'use server';

import { suggestPermissions } from '@/ai/flows/historical-data-role-suggestions';
import { roles, permissions } from '@/lib/data';

// This is a simplified example of how you might construct historical data.
// In a real application, this would come from a database or a log analysis system.
const getHistoricalData = (): string => {
  const data = roles.map(role => {
    const assignedPermissions = role.permissions.map(pId => permissions.find(p => p.id === pId)?.name).filter(Boolean);
    return `Role "${role.name}" (${role.description}) has permissions: [${assignedPermissions.join(', ')}]`;
  });
  return data.join('\n');
};

export async function getPermissionSuggestions(roleDescription: string) {
  try {
    const historicalData = getHistoricalData();
    const result = await suggestPermissions({ roleDescription, historicalData });
    
    // Map suggested permission names back to permission objects
    const suggestedPermissions = result.suggestedPermissions
      .map(name => permissions.find(p => p.name === name))
      .filter((p): p is NonNullable<typeof p> => p !== undefined);

    return {
      success: true,
      reasoning: result.reasoning,
      permissions: suggestedPermissions,
    };
  } catch (error) {
    console.error('AI suggestion failed:', error);
    return {
      success: false,
      error: 'Failed to get AI suggestions. Please try again.',
    };
  }
}
