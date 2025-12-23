import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { devices } from '@/lib/data';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Button } from '../ui/button';

export function DeviceStatusList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Status Perangkat IoT</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-3">
          {devices.map((device) => (
            <li key={device.id} className="flex items-center justify-between">
              <div>
                <p className="font-medium">{device.name}</p>
                <p className="text-sm text-muted-foreground">{device.type}</p>
              </div>
              <Badge
                variant={device.status === 'Online' ? 'default' : 'destructive'}
                className={cn(
                  'capitalize',
                  device.status === 'Online'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                )}
              >
                {device.status}
              </Badge>
            </li>
          ))}
        </ul>
        <Button asChild variant="outline" className="w-full">
            <Link href="/map">Lihat Peta Sebaran</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
