import { Book, Car, Bed, MoreHorizontal, type LucideIcon } from 'lucide-react';
import type { Complaint } from '@/lib/types';

type ComplaintCategoryIconProps = {
  category: Complaint['category'];
  className?: string;
};

const iconMap: Record<Complaint['category'], LucideIcon> = {
  Academics: Book,
  Hostel: Bed,
  Transport: Car,
  Other: MoreHorizontal,
};

export function ComplaintCategoryIcon({ category, className }: ComplaintCategoryIconProps) {
  const Icon = iconMap[category] || MoreHorizontal;
  return <Icon className={className} />;
}
