'use client';

import { useFormState } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  predictBatteryHealth,
  type PredictBatteryHealthOutput,
} from '@/ai/flows/predict-battery-health';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '../ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Loader2 } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

const FormSchema = z.object({
  historicalData: z
    .string()
    .min(1, 'Data historis tidak boleh kosong.'),
  environmentalFactors: z
    .string()
    .min(1, 'Faktor lingkungan tidak boleh kosong.'),
});

type PredictionResult = {
  data: PredictBatteryHealthOutput | null;
  error: string | null;
};

const initialResultState: PredictionResult = {
  data: null,
  error: null,
};

async function handlePrediction(
  prevState: PredictionResult,
  formData: FormData
): Promise<PredictionResult> {
  const validatedFields = FormSchema.safeParse({
    historicalData: formData.get('historicalData'),
    environmentalFactors: formData.get('environmentalFactors'),
  });

  if (!validatedFields.success) {
    return {
      data: null,
      error: 'Data input tidak valid. Mohon periksa kembali.',
    };
  }

  try {
    const result = await predictBatteryHealth(validatedFields.data);
    return { data: result, error: null };
  } catch (e) {
    return { data: null, error: 'Gagal mendapatkan prediksi dari AI.' };
  }
}

const defaultHistoricalData = `Time,Voltage,Current,Temp,SOC
2023-10-01 12:00,12.5V,1.2A,25C,90%
2023-10-01 13:00,12.8V,-0.5A,26C,92%
2023-10-01 14:00,13.1V,2.0A,27C,85%
2023-10-01 15:00,12.4V,-1.0A,28C,88%`;

const defaultEnvironmentalFactors = `Date,AvgTemp,SunlightHours
2023-10-01,28C,6
2023-10-02,29C,7
2023-10-03,27C,5`;

export function PredictionForm() {
  const [result, formAction] = useFormState(handlePrediction, initialResultState);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      historicalData: defaultHistoricalData,
      environmentalFactors: defaultEnvironmentalFactors,
    },
  });

  const { formState } = form;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Input Data</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form action={formAction} className="space-y-6">
              <FormField
                control={form.control}
                name="historicalData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data Historis Baterai</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Contoh: Time,Voltage,Current,Temp,SOC..."
                        className="h-32 font-mono text-xs"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Data historis CSV: voltase, arus, suhu, SOC.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="environmentalFactors"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Faktor Lingkungan</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Contoh: Date,AvgTemp,SunlightHours..."
                        className="h-32 font-mono text-xs"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Faktor lingkungan CSV: suhu rata-rata, jam sinar matahari.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={formState.isSubmitting}>
                {formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Jalankan Prediksi
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Hasil Prediksi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {formState.isSubmitting ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-8 w-1/2" />
            </div>
          ) : result.error ? (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{result.error}</AlertDescription>
            </Alert>
          ) : result.data ? (
            <>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Skor Kesehatan</p>
                <p className="text-4xl font-bold text-primary">
                  {Math.round(result.data.healthScore * 100)}%
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Prediksi Sisa Umur</p>
                <p className="text-2xl font-semibold">
                  {result.data.predictedLifespanMonths} bulan
                </p>
              </div>
              {result.data.warningMessage && (
                <Alert variant="destructive">
                  <AlertTitle>Peringatan Kritis</AlertTitle>
                  <AlertDescription>
                    {result.data.warningMessage}
                  </AlertDescription>
                </Alert>
              )}
            </>
          ) : (
            <div className="flex h-full items-center justify-center">
                <p className="text-muted-foreground">Hasil prediksi akan muncul di sini.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
