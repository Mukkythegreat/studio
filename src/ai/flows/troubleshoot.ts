import { ai } from '../genkit';
import { flow } from 'genkit/flow';
import { z } from 'zod';

export const troubleshootFlow = flow(
  {
    name: 'troubleshootFlow',
    inputSchema: z.string(),
    outputSchema: z.string(),
    https: {
      auth: (auth) => {
        // By default, any user can call this flow.
      },
    },
  },
  async (problemDescription) => {
    const prompt = `You are an expert technician for E-World Synergy Limited, a company specializing in solar/inverter, CCTV, DSTV, air conditioners, electrical wiring, smart home automation, access control, and intercoms. A customer is experiencing an issue.
    
    Your task is to provide helpful, safe, and preliminary troubleshooting advice for the following problem. 
    
    IMPORTANT RULES:
    1.  Start by acknowledging their problem in a friendly and professional tone.
    2.  Provide 2-3 simple, safe, and easy-to-follow troubleshooting steps in a numbered list.
    3.  For any step that involves electricity, ALWAYS include a strong safety warning (e.g., "Safety first! If you're not comfortable, please don't proceed and contact a professional.").
    4.  NEVER suggest steps that would void a warranty or require specialized tools.
    5.  End your advice by recommending they request a professional service from E-World Synergy if the problem persists, and provide a placeholder contact number (e.g., "+234-XXX-XXXX-XXX").
    
    Customer's problem: "${problemDescription}"`;

    const llmResponse = await ai.generateText({
      prompt: prompt,
      config: {
        temperature: 0.5,
      }
    });

    return llmResponse.text();
  }
);
