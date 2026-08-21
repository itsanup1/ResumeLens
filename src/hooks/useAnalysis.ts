import { useState, useCallback, useRef } from 'react';
import type { AnalysisResult, AnalysisError, AppState } from '../types/analysis';
import { submitResume } from '../api/webhook';
import { DEMO_RESULT } from '../data/demoFixture';

const IS_DEMO = import.meta.env.VITE_DEMO_MODE === 'true';

export interface AnalysisState {
  appState: AppState;
  file: File | null;
  jobDescription: string;
  jobUrl: string;
  result: AnalysisResult | null;
  error: AnalysisError | null;
  hadJobDescription: boolean;
}

export function useAnalysis() {
  const [state, setState] = useState<AnalysisState>({
    appState: 'idle',
    file: null,
    jobDescription: '',
    jobUrl: '',
    result: null,
    error: null,
    hadJobDescription: false,
  });

  const abortRef = useRef<AbortController | null>(null);

  const setFile = useCallback((file: File | null) => {
    setState((s) => ({ ...s, file }));
  }, []);

  const setJobDescription = useCallback((jobDescription: string) => {
    setState((s) => ({ ...s, jobDescription }));
  }, []);

  const setJobUrl = useCallback((jobUrl: string) => {
    setState((s) => ({ ...s, jobUrl }));
  }, []);

  const analyze = useCallback(async () => {
    if (!state.file) return;

    const hadJD = !!(state.jobDescription.trim() || state.jobUrl.trim());

    setState((s) => ({
      ...s,
      appState: 'loading',
      error: null,
      result: null,
      hadJobDescription: hadJD,
    }));

    // Demo mode: simulate delay then return fixture
    if (IS_DEMO) {
      await new Promise((r) => setTimeout(r, 4000));
      setState((s) => ({
        ...s,
        appState: 'success',
        result: DEMO_RESULT,
      }));
      return;
    }

    try {
      const result = await submitResume(
        state.file,
        state.jobDescription,
        state.jobUrl,
      );
      setState((s) => ({ ...s, appState: 'success', result }));
    } catch (err) {
      const error: AnalysisError =
        err && typeof err === 'object' && 'title' in err
          ? (err as AnalysisError)
          : {
              title: 'Something went wrong',
              message: 'An unexpected error occurred. Please try again.',
            };
      setState((s) => ({ ...s, appState: 'error', error }));
    }
  }, [state.file, state.jobDescription, state.jobUrl]);

  const retry = useCallback(() => {
    analyze();
  }, [analyze]);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setState({
      appState: 'idle',
      file: null,
      jobDescription: '',
      jobUrl: '',
      result: null,
      error: null,
      hadJobDescription: false,
    });
  }, []);

  const chooseAnotherFile = useCallback(() => {
    setState((s) => ({
      ...s,
      appState: 'idle',
      file: null,
      error: null,
      result: null,
    }));
  }, []);

  return {
    ...state,
    setFile,
    setJobDescription,
    setJobUrl,
    analyze,
    retry,
    reset,
    chooseAnotherFile,
  };
}
