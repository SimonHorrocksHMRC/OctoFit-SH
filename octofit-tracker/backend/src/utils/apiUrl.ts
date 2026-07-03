/**
 * Generate the API URL based on the environment
 * Supports GitHub Codespaces with CODESPACE_NAME environment variable
 */
export function getApiUrl(): string {
  const codespaceName = process.env.CODESPACE_NAME;
  const port = process.env.PORT || '8000';

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }

  const host = process.env.HOST || 'localhost';
  return `http://${host}:${port}`;
}

/**
 * Get the API base URL for frontend consumption
 */
export function getApiBaseUrl(): string {
  return getApiUrl();
}
