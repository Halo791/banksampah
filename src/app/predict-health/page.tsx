import { PredictionForm } from "@/components/predict-health/prediction-form";
import { Bot } from "lucide-react";

export default function PredictHealthPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Bot className="h-6 w-6" />
        </div>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Prediksi Kesehatan Baterai</h1>
            <p className="text-muted-foreground">
                Gunakan AI untuk memprediksi kesehatan dan sisa umur baterai berdasarkan data historis.
            </p>
        </div>
      </div>
      <PredictionForm />
    </div>
  );
}
