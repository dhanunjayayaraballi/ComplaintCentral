import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Complaint } from '@/lib/types';

type ComplaintStatusBadgeProps = {
  status: Complaint['status'];
};

export function ComplaintStatusBadge({ status }: ComplaintStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        'capitalize',
        status === 'Pending' && 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-700',
        status === 'In Progress' && 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-700',
        status === 'Resolved' && 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700',
      )}
    >
      {status}
    </Badge>
  );
}
