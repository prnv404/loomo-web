
import ProductCardSkeleton from './product-card-skeleton';

export default function ProductGridSkeleton() {
  return (
    <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {Array.from({ length: 6 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
            ))}
        </div>
    </section>
  );
}
