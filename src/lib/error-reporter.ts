/**
 * Error reporter — logs SDK errors to the console.
 * Can be extended to send to Sentry, LogRocket, etc.
 */
export function reportSDKError(context: string, error: unknown): void {
  console.error(`[SDK Error] ${context}:`, error);
}
