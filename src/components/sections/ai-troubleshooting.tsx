'use client';

import { useState } from 'react';
import { useFlow } from '@genkit-ai/next/client';
import { troubleshootFlow } from '@/ai/flows/troubleshoot';
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AiTroubleshooting() {
  const [problem, setProblem] = useState('');
  const [response, setResponse] = useState('');
  const [troubleshoot, { inProgress }] = useFlow(troubleshootFlow);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem.trim() || inProgress) return;
    setResponse('');
    try {
      const result = await troubleshoot(problem);
      setResponse(result);
    } catch (error) {
      console.error(error);
      setResponse("Sorry, I couldn't get troubleshooting advice at this moment. Please try again later.");
    }
  };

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
                <Textarea
                  placeholder="e.g., 'My solar inverter is beeping constantly' or 'My security camera feed is black.'"
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  rows={3}
                  disabled={inProgress}
                />
                <Button type="submit" disabled={inProgress || !problem.trim()} className="w-full sm:w-auto self-start">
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

              {inProgress && !response && (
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

              {response && (
                <div className="mt-6 rounded-lg border bg-background p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Bot className="h-6 w-6" />
                    </div>
                    <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                        <p className="font-semibold text-primary">E-World AI Assistant says:</p>
                        <div dangerouslySetInnerHTML={{ __html: response.replace(/\n/g, '<br />') }}/>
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
