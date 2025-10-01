// A plant problem diagnosis AI agent.
//
// - aiTroubleshoot - A function that handles the AI troubleshooting process.
// - AiTroubleshootInput - The input type for the aiTroubleshoot function.
// - AiTroubleshootOutput - The return type for the aiTroubleshoot function.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTroubleshootInputSchema = z.object({
  systemType: z
    .string()
    .describe(
      'The type of system to troubleshoot (e.g., solar, CCTV, electrical, etc.).'
    ),
  issueDescription: z.string().describe('A detailed description of the issue.'),
});
export type AiTroubleshootInput = z.infer<typeof AiTroubleshootInputSchema>;

const AiTroubleshootOutputSchema = z.object({
  diagnosis: z.string().describe('The diagnosis of the issue.'),
  suggestedSolutions: z.string().describe('Suggested solutions to try.'),
  professionalAssistanceRecommended: z
    .boolean()
    .describe(
      'Whether or not professional assistance is recommended based on the issue.'
    ),
});
export type AiTroubleshootOutput = z.infer<typeof AiTroubleshootOutputSchema>;

export async function aiTroubleshoot(
  input: AiTroubleshootInput
): Promise<AiTroubleshootOutput> {
  return aiTroubleshootFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTroubleshootPrompt',
  input: {schema: AiTroubleshootInputSchema},
  output: {schema: AiTroubleshootOutputSchema},
  prompt: `You are an expert troubleshooter for various home and industrial systems.

You will use the provided information about the system type and issue description to diagnose the problem and suggest solutions.

System Type: {{{systemType}}}
Issue Description: {{{issueDescription}}}

Based on the issue, determine if professional assistance is recommended.

Respond in a clear and concise manner.`,
});

const aiTroubleshootFlow = ai.defineFlow(
  {
    name: 'aiTroubleshootFlow',
    inputSchema: AiTroubleshootInputSchema,
    outputSchema: AiTroubleshootOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
