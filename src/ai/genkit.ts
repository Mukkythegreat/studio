import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [
    googleAI(),
  ],
  // Log developer-friendly errors to the console
  logLevel: 'debug',
  // Perform OpenTelemetry instrumentation and enable trace collection
  enableTracingAndMetrics: true,
});
