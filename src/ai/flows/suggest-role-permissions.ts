'use server';

/**
 * @fileOverview A role permission suggestion AI agent.
 *
 * - suggestRolePermissions - A function that suggests permissions for a given role description.
 * - SuggestRolePermissionsInput - The input type for the suggestRolePermissions function.
 * - SuggestRolePermissionsOutput - The return type for the suggestRolePermissions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRolePermissionsInputSchema = z.object({
  roleDescription: z
    .string()
    .describe('The description of the role for which permissions are to be suggested.'),
});
export type SuggestRolePermissionsInput = z.infer<typeof SuggestRolePermissionsInputSchema>;

const SuggestRolePermissionsOutputSchema = z.object({
  suggestedPermissions: z
    .array(z.string())
    .describe('An array of suggested permissions for the role.'),
});
export type SuggestRolePermissionsOutput = z.infer<typeof SuggestRolePermissionsOutputSchema>;

export async function suggestRolePermissions(
  input: SuggestRolePermissionsInput
): Promise<SuggestRolePermissionsOutput> {
  return suggestRolePermissionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRolePermissionsPrompt',
  input: {schema: SuggestRolePermissionsInputSchema},
  output: {schema: SuggestRolePermissionsOutputSchema},
  prompt: `You are an expert in access control and security.

You will be provided with a description of a role and your job is to suggest a list of permissions that would be appropriate for this role.

Role Description: {{{roleDescription}}}

Please provide the suggested permissions as a JSON array of strings. Do not include any other text in your response. Each string should be a single permission.
`,
});

const suggestRolePermissionsFlow = ai.defineFlow(
  {
    name: 'suggestRolePermissionsFlow',
    inputSchema: SuggestRolePermissionsInputSchema,
    outputSchema: SuggestRolePermissionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
