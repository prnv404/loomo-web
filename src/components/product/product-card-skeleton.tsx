
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ProductCardSkeletonProps {
  className?: string;
}

export default function ProductCardSkeleton({ className }: ProductCardSkeletonProps) {
  return (
    <Card className={cn('overflow-hidden border-none shadow-none rounded-lg flex flex-col', className)}>
      <CardHeader className="p-0 relative">
        <Skeleton className="aspect-[3/4] w-full" />
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-5 w-full mt-2" />
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <Skeleton className="h-7 w-1/3" />
        <Skeleton className="h-9 w-9 rounded-md shrink-0" />
      </CardFooter>
    </Card>
  );
}
