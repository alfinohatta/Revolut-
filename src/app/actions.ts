'use server';

import { getFinancialToolRecommendations, type FinancialToolRecommendationsInput } from '@/ai/flows/ai-powered-financial-tool-recommendations';
import { z } from 'zod';

const formSchema = z.object({
  location: z.string().min(2, { message: 'Location must be at least 2 characters.' }),
  transactionHistory: z.string().min(10, { message: 'Please provide a brief summary of your recent spending.' }),
  financialGoals: z.string().min(10, { message: 'Please describe your financial goals.' }),
});

type State = {
  success: boolean;
  data?: {
    recommendations: string[];
    reasoning: string;
  };
  error?: string;
  details?: z.ZodIssue[];
}

export async function getRecommendations(prevState: State | null, formData: FormData): Promise<State> {
  
  const rawFormData = {
    location: formData.get('location'),
    transactionHistory: formData.get('transactionHistory'),
    financialGoals: formData.get('financialGoals'),
  };

  const validatedFields = formSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    return {
      success: false,
      error: 'Validation failed.',
      details: validatedFields.error.issues,
    };
  }

  try {
    const result = await getFinancialToolRecommendations(validatedFields.data as FinancialToolRecommendationsInput);
    if (result) {
      return { success: true, data: result };
    } else {
      return { success: false, error: 'Failed to get recommendations.' };
    }
  } catch (error) {
    console.error(error);
    return { success: false, error: 'An unexpected error occurred on the server.' };
  }
}
