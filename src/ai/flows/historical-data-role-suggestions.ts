'use server';

/**
 * @fileOverview This file defines a Genkit flow to recommend permissions for a role based on historical data and similar roles.
 *
 * - suggestPermissions - A function that suggests permissions for a given role.
 * - SuggestPermissionsInput - The input type for the suggestPermissions function.
 * - SuggestPermissionsOutput - The return type for the suggestPermissions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPermissionsInputSchema = z.object({
  roleDescription: z
    .string()
    .describe(
      'A description of the role for which permissions are to be suggested.'
    ),
  historicalData: z
    .string()
    .describe(
      'Historical data of existing roles and their assigned permissions.'
    ),
});
export type SuggestPermissionsInput = z.infer<typeof SuggestPermissionsInputSchema>;

const SuggestPermissionsOutputSchema = z.object({
  suggestedPermissions: z
    .array(z.string())
    .describe('An array of suggested permissions for the role.'),
  reasoning: z
    .string()
    .describe('Explanation of why the tool recommended the permissions.'),
});
export type SuggestPermissionsOutput = z.infer<typeof SuggestPermissionsOutputSchema>;

export async function suggestPermissions(
  input: SuggestPermissionsInput
): Promise<SuggestPermissionsOutput> {
  return suggestPermissionsFlow(input);
}

const suggestPermissionsPrompt = ai.definePrompt({
  name: 'suggestPermissionsPrompt',
  input: {schema: SuggestPermissionsInputSchema},
  output: {schema: SuggestPermissionsOutputSchema},
  prompt: `You are an expert in access control and security best practices. Based on the role description and historical data provided, suggest a set of permissions for the role.

Role Description: {{{roleDescription}}}

Historical Data: {{{historicalData}}}

Consider the historical data and suggest permissions that are commonly assigned to similar roles. Provide a rationale for each suggested permission.

Output the list of suggested permissions and reasoning in a JSON format.`,
});

const suggestPermissionsFlow = ai.defineFlow(
  {
    name: 'suggestPermissionsFlow',
    inputSchema: SuggestPermissionsInputSchema,
    outputSchema: SuggestPermissionsOutputSchema,
  },
  async input => {
    const {output} = await suggestPermissionsPrompt(input);
    return output!;
  }
);
