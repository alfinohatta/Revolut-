"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getRecommendations } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Bot, Lightbulb, CheckCircle } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Analyzing..." : "Get Recommendations"}
    </Button>
  );
}

export default function AiRecommender() {
  const [state, formAction] = useFormState(getRecommendations, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.success === false && state.error && !state.details) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <section id="ai-recommender" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            Your Personal Financial Assistant
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Tell us about yourself, and our AI will suggest the best Revolut features to help you achieve your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
          <Card>
            <CardHeader>
              <CardTitle>Tell Us About You</CardTitle>
              <CardDescription>The more details you provide, the better the recommendations.</CardDescription>
            </CardHeader>
            <form action={formAction}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Your Location</Label>
                  <Input id="location" name="location" placeholder="e.g., London, UK" />
                   {state?.details?.find(d => d.path[0] === 'location') && <p className="text-sm text-destructive">{state?.details?.find(d => d.path[0] === 'location')?.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="transactionHistory">Spending Habits</Label>
                  <Textarea
                    id="transactionHistory"
                    name="transactionHistory"
                    placeholder="e.g., Mostly spend on dining out, online shopping, and travel."
                  />
                  {state?.details?.find(d => d.path[0] === 'transactionHistory') && <p className="text-sm text-destructive">{state?.details?.find(d => d.path[0] === 'transactionHistory')?.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="financialGoals">Financial Goals</Label>
                  <Textarea
                    id="financialGoals"
                    name="financialGoals"
                    placeholder="e.g., I want to save for a down payment on a house and invest in stocks."
                  />
                  {state?.details?.find(d => d.path[0] === 'financialGoals') && <p className="text-sm text-destructive">{state?.details?.find(d => d.path[0] === 'financialGoals')?.message}</p>}
                </div>
              </CardContent>
              <CardFooter>
                <SubmitButton />
              </CardFooter>
            </form>
          </Card>

          <Card className="bg-muted">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-6 w-6" />
                AI Recommendations
              </CardTitle>
              <CardDescription>
                Our AI will generate personalized suggestions for you here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {state?.success && state.data ? (
                <div className="space-y-6">
                  <Alert className="bg-background">
                    <CheckCircle className="h-4 w-4" />
                    <AlertTitle className="font-headline">Recommended for you:</AlertTitle>
                    <AlertDescription>
                      <ul className="list-disc pl-5 mt-2 space-y-1">
                        {state.data.recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
                      </ul>
                    </AlertDescription>
                  </Alert>

                  <Alert className="bg-background">
                    <Lightbulb className="h-4 w-4" />
                    <AlertTitle className="font-headline">Reasoning</AlertTitle>
                    <AlertDescription>
                      <p className="mt-2">{state.data.reasoning}</p>
                    </AlertDescription>
                  </Alert>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-8 space-y-2 text-muted-foreground">
                  <Bot size={48} />
                  <p>Your personalized results will appear here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
