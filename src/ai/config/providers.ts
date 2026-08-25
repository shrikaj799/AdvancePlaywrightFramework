export function hasApiKey(): boolean {
  // Check for common API keys in process.env
  return !!(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY);
}
