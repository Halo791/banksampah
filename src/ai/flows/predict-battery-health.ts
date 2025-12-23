'use server';

/**
 * @fileOverview A battery health prediction AI agent.
 *
 * - predictBatteryHealth - A function that predicts battery health.
 * - PredictBatteryHealthInput - The input type for the predictBatteryHealth function.
 * - PredictBatteryHealthOutput - The return type for the predictBatteryHealth function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictBatteryHealthInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'Historical data of the battery, including voltage, current, temperature, and SOC. The data should be comma separated values, with each line representing a timestamped entry.'
    ),
  environmentalFactors: z
    .string()
    .describe(
      'Environmental factors affecting the battery, such as average daily temperature, humidity, and exposure to sunlight. The data should be comma separated values, with each line representing a timestamped entry.'
    ),
});
export type PredictBatteryHealthInput = z.infer<typeof PredictBatteryHealthInputSchema>;

const PredictBatteryHealthOutputSchema = z.object({
  healthScore: z
    .number()
    .describe(
      'A score from 0 to 1 indicating the predicted health of the battery.  0 is very unhealthy, 1 is very healthy.'
    ),
  predictedLifespanMonths: z
    .number()
    .describe('The predicted remaining lifespan of the battery in months.'),
  warningMessage: z
    .string()
    .describe(
      'A warning message if the battery health is below a certain threshold.
' + '      If the healthScore is above the threshold, this should be an empty string.
'
    ),
});
export type PredictBatteryHealthOutput = z.infer<typeof PredictBatteryHealthOutputSchema>;

export async function predictBatteryHealth(
  input: PredictBatteryHealthInput
): Promise<PredictBatteryHealthOutput> {
  return predictBatteryHealthFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictBatteryHealthPrompt',
  input: {schema: PredictBatteryHealthInputSchema},
  output: {schema: PredictBatteryHealthOutputSchema},
  prompt: `You are an expert in battery health prediction. You will be given historical data about the battery, as well as environmental factors that affect the battery.

Based on this data, you will predict the health of the battery and its remaining lifespan.

Historical Data:
{{{historicalData}}}

Environmental Factors:
{{{environmentalFactors}}}

Output a health score between 0 and 1, where 0 is very unhealthy and 1 is very healthy.
Output the predicted remaining lifespan of the battery in months.
If the battery health is below a score of 0.2, output a warning message.

Ensure that the health score and predicted lifespan is based on the provided input data.


Here is the output schema:
{{outputSchemaDescription}}`,
});

const predictBatteryHealthFlow = ai.defineFlow(
  {
    name: 'predictBatteryHealthFlow',
    inputSchema: PredictBatteryHealthInputSchema,
    outputSchema: PredictBatteryHealthOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
