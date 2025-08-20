
import ProductGrid from '@/components/product/product-grid';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/mock-data';
import Link from 'next/link';

const wishlistItems = products.slice(2, 5);

export default function WishlistPage() {
  return (
    <div>
      <h1 className="text-3xl font-headline mb-6">My Wishlist</h1>
      {wishlistItems.length > 0 ? (
        <ProductGrid products={wishlistItems} />
      ) : (
        <div className="text-center py-16 border rounded-lg">
          <p className="text-muted-foreground">Your wishlist is empty.</p>
          <p className="text-sm text-muted-foreground mt-2">
            Add items you love to your wishlist to keep track of them.
          </p>
          <Button asChild className="mt-4">
            <Link href="/">Discover Products</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
