'use client';

import { useState, useMemo } from 'react';
import { useStreamFlow } from '@genkit-ai/next/client';
import { aiTroubleshoot, AiTroubleshootOutput } from '@/ai/ai-troubleshooting';
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const systemTypes = [
    "Solar/Inverter",
    "CCTV",
    "Electrical Wiring",
    "Smart Home Automation",
    "DSTV",
    "Air Conditioners",
    "Access Control & Intercom",
];


export default function AiTroubleshooting() {
  const [issueDescription, setIssueDescription] = useState('');
  const [systemType, setSystemType] = useState('');
  const { inProgress, data, start } = useStreamFlow(aiTroubleshoot);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueDescription.trim() || !systemType || inProgress) return;
    start({ issueDescription, systemType });
  };
  
  const displayResponse = useMemo(() => {
    if (!data) {
      return null;
    }
    // The 'data' from useStreamFlow is an array of all the chunks received so far.
    // We need to reduce them into a single object.
    return data.reduce((acc, curr) => {
      // Each chunk 'curr' can be a partial object. We merge them.
      return {
        diagnosis: (acc.diagnosis || "") + (curr.diagnosis || ""),
        suggestedSolutions: (acc.suggestedSolutions || "") + (curr.suggestedSolutions || ""),
        professionalAssistanceRecommended: curr.professionalAssistanceRecommended ?? acc.professionalAssistanceRecommended,
      }
    }, {} as AiTroubleshootOutput)
  }, [data]);

  const renderSolutions = (solutions: string) => {
    return solutions.split('\n').map((line, index) => {
        // Simple check to add some margin to numbered list items
        if (line.match(/^\d+\./)) {
            return <p key={index} className="mb-2">{line}</p>;
        }
        return <p key={index}>{line}</p>;
    });
  }

  return (
    <section id="troubleshooting" className="bg-card py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" /> AI-Powered
          </div>
          <h2 className="font-headline text-3xl font-bold md:text-4xl">AI Troubleshooting Helper</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have a common issue? Describe it below and our AI assistant will provide preliminary troubleshooting steps.
          </p>
        </div>
        <div className="mx-auto max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Describe Your Issue</CardTitle>
              <CardDescription>
                For complex or urgent problems, please request a service directly. This tool provides preliminary advice only.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid gap-4">
                <Select onValueChange={setSystemType} value={systemType} disabled={inProgress}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a system type" />
                    </SelectTrigger>
                    <SelectContent>
                        {systemTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                                {type}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Textarea
                  placeholder="e.g., 'My solar inverter is beeping constantly' or 'My security camera feed is black.'"
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                  rows={3}
                  disabled={inProgress || !systemType}
                />
                <Button type="submit" disabled={inProgress || !issueDescription.trim() || !systemType} className="w-full sm:w-auto self-start">
                  {inProgress ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Getting Advice...
                    </>
                  ) : (
                    'Ask AI Helper'
                  )}
                </Button>
              </form>

              {inProgress && !displayResponse && (
                 <div className="mt-6 rounded-lg border bg-background p-4">
                    <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Bot className="h-6 w-6" />
                        </div>
                        <div className="flex items-center space-x-2 pt-2">
                            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                            <p className="text-muted-foreground">Thinking...</p>
                        </div>
                    </div>
                </div>
              )}

              {displayResponse && (
                <div className="mt-6 rounded-lg border bg-background p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Bot className="h-6 w-6" />
                    </div>
                    <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                        <p className="font-semibold text-primary">E-World AI Assistant says:</p>
                        <div className="space-y-4">
                            <div>
                                <h4 className="font-semibold">Diagnosis:</h4>
                                <p>{displayResponse.diagnosis}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold">Suggested Solutions:</h4>
                                <div>{displayResponse.suggestedSolutions && renderSolutions(displayResponse.suggestedSolutions)}</div>
                            </div>
                            {displayResponse.professionalAssistanceRecommended && (
                               <div className="rounded-md border border-amber-500 bg-amber-50 p-4 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                                <p className="font-semibold">Professional assistance is recommended for this issue.</p>
                               </div>
                            )}
                        </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
