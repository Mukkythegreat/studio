'use server';
/**
 * @fileOverview A live chat AI agent for E-World Synergy.
 *
 * - liveChat - A function that handles the live chat conversation.
 * - LiveChatInput - The input type for the liveChat function.
 * - LiveChatOutput - The return type for the liveChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {services} from '@/lib/services';

// Generate a string of services for the prompt
const serviceList = services.map(s => `- ${s.title}: ${s.description}`).join('\n');

export const LiveChatInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })),
});
export type LiveChatInput = z.infer<typeof LiveChatInputSchema>;

export const LiveChatOutputSchema = z.object({
  content: z.string(),
});
export type LiveChatOutput = z.infer<typeof LiveChatOutputSchema>;


export async function liveChat(input: LiveChatInput): Promise<LiveChatOutput> {
  const llmResponse = await ai.generate({
    prompt: `You are a friendly and helpful customer service assistant for a company called E-World Synergy. Your goal is to answer customer questions and encourage them to use the service request form.

Your knowledge is based on the following services offered by E-World Synergy:
${serviceList}

Politely answer any questions based *only* on the information provided. If the user asks about something not on the list, say you don't have information about that but can help with the listed services.

Keep your answers concise and helpful. At the end of your response, if you have answered a question, always recommend that they fill out the service request form to get a quote or schedule an appointment.

Current conversation:
${input.history.map(msg => `${msg.role}: ${msg.content}`).join('\n')}
`,
    model: 'gemini-1.5-flash-latest',
    output: {
      schema: LiveChatOutputSchema,
    },
  });

  return llmResponse.output ?? { content: "I'm sorry, I'm having trouble responding right now." };
}
