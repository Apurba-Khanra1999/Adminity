'use client';

import * as React from 'react';
import { type Role, type Permission } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { WandSparkles, Loader2, Info } from 'lucide-react';
import { getPermissionSuggestions } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';

interface PermissionManagerProps {
  role: Role;
  allPermissions: Permission[];
}

interface SuggestionResult {
    reasoning: string;
    permissions: Permission[];
}

export function PermissionManager({ role, allPermissions }: PermissionManagerProps) {
  const [selectedPermissions, setSelectedPermissions] = React.useState<Set<string>>(
    new Set(role.permissions)
  );
  const [isLoading, setIsLoading] = React.useState(false);
  const [suggestion, setSuggestion] = React.useState<SuggestionResult | null>(null);
  const [isSuggestionDialogOpen, setSuggestionDialogOpen] = React.useState(false);
  const { toast } = useToast();

  const handleTogglePermission = (permissionId: string) => {
    const newSelection = new Set(selectedPermissions);
    if (newSelection.has(permissionId)) {
      newSelection.delete(permissionId);
    } else {
      newSelection.add(permissionId);
    }
    setSelectedPermissions(newSelection);
  };

  const handleSuggestPermissions = async () => {
    setIsLoading(true);
    setSuggestion(null);
    const result = await getPermissionSuggestions(role.description);
    if (result.success && result.permissions) {
      setSuggestion({ reasoning: result.reasoning, permissions: result.permissions });
      setSuggestionDialogOpen(true);
    } else {
      toast({
        variant: 'destructive',
        title: 'Suggestion Failed',
        description: result.error || 'Could not fetch AI-powered suggestions.',
      });
    }
    setIsLoading(false);
  };
  
  const handleApplySuggestions = () => {
    if (suggestion) {
        const suggestedIds = new Set(suggestion.permissions.map(p => p.id));
        setSelectedPermissions(suggestedIds);
    }
    setSuggestionDialogOpen(false);
  }

  const handleSave = () => {
    // In a real app, this would be an API call
    console.log('Saving permissions for role:', role.id, Array.from(selectedPermissions));
    toast({
      title: 'Permissions Saved',
      description: `Updated permissions for the "${role.name}" role.`,
    });
  };

  const permissionsByCategory = allPermissions.reduce((acc, permission) => {
    (acc[permission.category] = acc[permission.category] || []).push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  return (
    <Card>
      <CardHeader>
        <CardTitle className='font-headline'>Manage Permissions</CardTitle>
        <CardDescription>Assign or revoke permissions for this role.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Accordion type="multiple" defaultValue={Object.keys(permissionsByCategory)} className="w-full">
          {Object.entries(permissionsByCategory).map(([category, permissions]) => (
            <AccordionItem value={category} key={category}>
              <AccordionTrigger className='text-base font-semibold'>{category}</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 pl-2">
                  {permissions.map((permission) => (
                    <div key={permission.id} className="flex items-start gap-3">
                      <Checkbox
                        id={permission.id}
                        checked={selectedPermissions.has(permission.id)}
                        onCheckedChange={() => handleTogglePermission(permission.id)}
                        className="mt-1"
                      />
                      <div className="grid gap-0.5">
                        <label htmlFor={permission.id} className="font-medium">
                          {permission.name}
                        </label>
                        <p className="text-sm text-muted-foreground">
                          {permission.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <Separator />
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={handleSuggestPermissions} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <WandSparkles className="mr-2 h-4 w-4" />
            )}
            AI Suggest
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </CardContent>

        <AlertDialog open={isSuggestionDialogOpen} onOpenChange={setSuggestionDialogOpen}>
            <AlertDialogContent className="max-w-2xl">
            <AlertDialogHeader>
                <AlertDialogTitle className="font-headline flex items-center gap-2">
                <WandSparkles className="h-5 w-5 text-accent" />
                AI Permission Suggestions
                </AlertDialogTitle>
                <AlertDialogDescription>
                Based on the role description and historical data, here are some suggested permissions.
                </AlertDialogDescription>
            </AlertDialogHeader>
            {suggestion && (
                <div className="max-h-[50vh] overflow-y-auto pr-4 space-y-4">
                <div className="rounded-lg border bg-muted/50 p-4">
                    <div className="flex items-start gap-3">
                        <Info className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                        <div>
                            <h4 className="font-semibold">Reasoning</h4>
                            <p className="text-sm text-muted-foreground">{suggestion.reasoning}</p>
                        </div>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold mb-2">Suggested Permissions ({suggestion.permissions.length})</h4>
                    <div className="flex flex-wrap gap-2">
                    {suggestion.permissions.map(p => (
                        <Badge key={p.id} variant="secondary">{p.name}</Badge>
                    ))}
                    </div>
                </div>
                </div>
            )}
            <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleApplySuggestions}>Apply Suggestions</AlertDialogAction>
            </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </Card>
  );
}
