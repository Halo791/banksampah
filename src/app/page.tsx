'use client';
import type { ComponentProps } from 'react';
import React, { useEffect, useState } from 'react';
import {
  Battery,
  BatteryCharging,
  Gauge,
  Thermometer,
  Zap,
} from 'lucide-react';
import Link from 'next/link';

import { OverviewCard } from '@/components/dashboard/overview-card';
import { EnergyChart } from '@/components/dashboard/energy-chart';
import { DeviceStatusList } from '@/components/dashboard/device-status-list';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { predictBatteryHealth } from '@/ai/flows/predict-battery-health';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

type BatteryHealthState = {
  loading: boolean;
  data: Awaited<ReturnType<typeof predictBatteryHealth>> | null;
  error: string | null;
};

export default function DashboardPage() {
  const [soc, setSoc] = useState(88);
  const [voltage, setVoltage] = useState(12.7);
  const [current, setCurrent] = useState(1.5);
  const [temperature, setTemperature] = useState(28);

  const [batteryHealth, setBatteryHealth] = useState<BatteryHealthState>({
    loading: true,
    data: null,
    error: null,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setSoc((prev) => Math.min(100, Math.max(0, prev + (Math.random() - 0.5) * 2)));
      setVoltage((prev) =>
        Math.min(14, Math.max(11, prev + (Math.random() - 0.5) * 0.2))
      );
      setCurrent((prev) =>
        Math.min(5, Math.max(-2, prev + (Math.random() - 0.5) * 0.5))
      );
      setTemperature((prev) =>
        Math.min(40, Math.max(15, prev + (Math.random() - 0.5) * 1))
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchBatteryHealth = async () => {
      try {
        const historicalData = `Time,Voltage,Current,Temp,SOC
2023-10-01 12:00,12.5V,1.2A,25C,90%
2023-10-01 13:00,12.8V,-0.5A,26C,92%
2023-10-01 14:00,13.1V,2.0A,27C,85%`;
        const environmentalFactors = `Date,AvgTemp,SunlightHours
2023-10-01,28C,6
2023-10-02,29C,7`;
        
        const result = await predictBatteryHealth({ historicalData, environmentalFactors });
        setBatteryHealth({ loading: false, data: result, error: null });
      } catch (e) {
        setBatteryHealth({ loading: false, data: null, error: 'Failed to predict battery health.' });
      }
    };

    fetchBatteryHealth();
  }, []);

  const power = voltage * current;
  const isCharging = current > 0;

  const getSocIcon = (
    socValue: number
  ): ComponentProps<typeof Battery>['name'] => {
    if (socValue > 80) return 'battery-full';
    if (socValue > 50) return 'battery-medium';
    if (socValue > 20) return 'battery-low';
    return 'battery-warning';
  };

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <div className="lg:col-span-4">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Selamat datang di panel monitoring Bank Sampah Pokmas Terus Maju.
        </p>
      </div>

      <OverviewCard
        title="State of Charge (SOC)"
        value={`${soc.toFixed(1)}%`}
        icon={isCharging ? BatteryCharging : Battery}
        statusText={isCharging ? 'Mengisi' : 'Digunakan'}
        statusColor={isCharging ? 'text-green-500' : 'text-yellow-500'}
      />
      <OverviewCard
        title="Tegangan Baterai"
        value={`${voltage.toFixed(2)} V`}
        icon={Zap}
        statusText="Stabil"
      />
      <OverviewCard
        title="Daya"
        value={`${power.toFixed(2)} W`}
        icon={Gauge}
        statusText={isCharging ? 'Daya Masuk' : 'Daya Keluar'}
      />
      <OverviewCard
        title="Suhu Baterai"
        value={`${temperature.toFixed(1)}°C`}
        icon={Thermometer}
        statusText="Normal"
      />

      <div className="md:col-span-2 lg:col-span-3">
        <EnergyChart />
      </div>

      <div className="md:col-span-2 lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Prediksi Kesehatan Baterai</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {batteryHealth.loading ? (
              <div className="space-y-2">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
              </div>
            ) : batteryHealth.error ? (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{batteryHealth.error}</AlertDescription>
              </Alert>
            ) : batteryHealth.data ? (
              <>
                <div>
                  <p className="text-sm text-muted-foreground">Skor Kesehatan</p>
                  <p className="text-2xl font-bold">
                    {Math.round(batteryHealth.data.healthScore * 100)}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Prediksi Sisa Umur</p>
                  <p className="text-lg font-semibold">
                    {batteryHealth.data.predictedLifespanMonths} bulan
                  </p>
                </div>
                {batteryHealth.data.warningMessage && (
                  <Alert variant="destructive">
                    <AlertTitle>Peringatan</AlertTitle>
                    <AlertDescription>
                      {batteryHealth.data.warningMessage}
                    </AlertDescription>
                  </Alert>
                )}
                <Button asChild className="w-full">
                  <Link href="/predict-health">Lihat Detail Prediksi</Link>
                </Button>
              </>
            ) : null}
          </CardContent>
        </Card>
      </div>
      
      <div className="md:col-span-2">
        <DeviceStatusList />
      </div>

    </div>
  );
}
