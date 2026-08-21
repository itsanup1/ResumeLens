import Header from './components/Header';
import UploadView from './components/UploadView';
import LoadingView from './components/LoadingView';
import ErrorCard from './components/ErrorCard';
import ResultsView from './components/ResultsView';
import { useAnalysis } from './hooks/useAnalysis';

export default function App() {
  const analysis = useAnalysis();

  return (
    <div className="min-h-screen">
      <Header
        appState={analysis.appState}
        result={analysis.result}
        onReset={analysis.reset}
      />

      <main className="animate-fade-in">
        {analysis.appState === 'idle' && (
          <UploadView
            file={analysis.file}
            jobDescription={analysis.jobDescription}
            jobUrl={analysis.jobUrl}
            onFileSelect={analysis.setFile}
            onJobDescriptionChange={analysis.setJobDescription}
            onJobUrlChange={analysis.setJobUrl}
            onAnalyze={analysis.analyze}
          />
        )}

        {analysis.appState === 'loading' && analysis.file && (
          <LoadingView
            fileName={analysis.file.name}
            hasJobDescription={analysis.hadJobDescription}
            onReset={analysis.reset}
          />
        )}

        {analysis.appState === 'error' && analysis.error && (
          <ErrorCard
            error={analysis.error}
            onRetry={analysis.retry}
            onChooseAnother={analysis.chooseAnotherFile}
          />
        )}

        {analysis.appState === 'success' && analysis.result && (
          <ResultsView
            result={analysis.result}
            hadJobDescription={analysis.hadJobDescription}
          />
        )}
      </main>
    </div>
  );
}
