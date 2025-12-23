'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Download, FileText, Zap } from 'lucide-react';

export default function ReportsPage() {
  const { toast } = useToast();

  const handleDownload = (reportName: string) => {
    toast({
      title: 'Laporan Dibuat',
      description: `${reportName} sedang diunduh.`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Laporan</h1>
        <p className="text-muted-foreground">
          Hasilkan laporan operasional dan energi secara periodik.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            <div className="rounded-lg bg-primary/10 p-3">
                <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle>Laporan Sampah</CardTitle>
              <CardDescription>
                Laporan transaksi sampah harian, bulanan, atau tahunan.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => handleDownload('Laporan Sampah')}>
              <Download className="mr-2 h-4 w-4" />
              Unduh Laporan
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
             <div className="rounded-lg bg-primary/10 p-3">
                <Zap className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle>Laporan Penggunaan Energi</CardTitle>
              <CardDescription>
                Laporan historis penggunaan dan produksi energi dari sistem.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => handleDownload('Laporan Energi')}>
              <Download className="mr-2 h-4 w-4" />
              Unduh Laporan
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
