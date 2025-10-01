import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {nextPlugin} from '@genkit-ai/next';

export const ai = genkit({
  plugins: [
    googleAI(),
    nextPlugin({
      // Genkit Dev UI is available at http://localhost:9002/genkit
      // You can also specify a different path:
      // devUiPath: '/custom/genkit/path'
    }),
  ],
  // Log developer-friendly errors to the console
  logLevel: 'debug',
  // Perform OpenTelemetry instrumentation and enable trace collection
  enableTracingAndMetrics: true,
});
