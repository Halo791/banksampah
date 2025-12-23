import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type OverviewCardProps = {
  title: string;
  value: string;
  icon: LucideIcon;
  statusText?: string;
  statusColor?: string;
};

export function OverviewCard({
  title,
  value,
  icon: Icon,
  statusText,
  statusColor = 'text-muted-foreground',
}: OverviewCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {statusText && (
          <p className={cn('text-xs', statusColor)}>{statusText}</p>
        )}
      </CardContent>
    </Card>
  );
}
