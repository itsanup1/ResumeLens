import type { AnalysisResult, AnalysisError } from '../types/analysis';

const TIMEOUT_MS = 60_000;

/**
 * Returns the configured n8n webhook URL.
 * Throws a descriptive error in development if not set.
 */
function getWebhookUrl(): string {
  const url = import.meta.env.VITE_N8N_WEBHOOK_URL;
  if (!url) {
    throw {
      title: 'Webhook not configured',
      message:
        'Set VITE_N8N_WEBHOOK_URL in your .env file to connect to your n8n webhook endpoint.',
    } satisfies AnalysisError;
  }
  return url;
}

/**
 * Submit a resume for analysis via the n8n webhook.
 */
export async function submitResume(
  file: File,
  jobDescription?: string,
  jobUrl?: string,
): Promise<AnalysisResult> {
  const url = getWebhookUrl();

  const formData = new FormData();
  formData.append('resume', file);
  if (jobDescription?.trim()) {
    formData.append('jobDescription', jobDescription.trim());
  }
  if (jobUrl?.trim()) {
    formData.append('jobUrl', jobUrl.trim());
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw {
        title: 'Request timed out',
        message:
          'The analysis took longer than expected. Please try again — most resumes process in under 30 seconds.',
      } satisfies AnalysisError;
    }
    throw {
      title: 'Connection failed',
      message:
        'Unable to reach the analysis service. Check your internet connection and try again.',
    } satisfies AnalysisError;
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    throw {
      title: 'Analysis failed',
      message:
        response.status === 422
          ? "The uploaded file could not be read. Make sure it's a valid PDF or DOCX."
          : `Something went wrong (status ${response.status}). Please try again.`,
    } satisfies AnalysisError;
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw {
      title: 'Unexpected response',
      message:
        'The analysis service returned an unreadable response. Please try again.',
    } satisfies AnalysisError;
  }

  // Basic shape validation
  if (!data || typeof data !== 'object') {
    throw {
      title: 'Unexpected response',
      message:
        'The analysis service returned an unexpected format. Please try again.',
    } satisfies AnalysisError;
  }

  return data as AnalysisResult;
}
