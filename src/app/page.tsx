
"use client";

import ProductFilters from '@/components/product/product-filters';
import ProductGrid from '@/components/product/product-grid';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/mock-data';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { SlidersHorizontal } from 'lucide-react';
import React from 'react';
import { HeroCarousel } from '@/components/home/hero-carousel';
import ProductGridSkeleton from '@/components/product/product-grid-skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';


export default function Home() {
  const [filtersOpen, setFiltersOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Simulate a network request

    return () => clearTimeout(timer);
  }, []);


  return (
    <div>
      <HeroCarousel />
      <div className="container mx-auto px-4 pt-4 md:pt-8">
        <div className="flex justify-between items-center mb-4 lg:hidden">
          <h2 className="text-xl font-headline">Products</h2>
          <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
            <SheetTrigger asChild>
              <Button variant="outline">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px] p-0">
                <ScrollArea className="h-full">
                    <div className="p-6 pt-8">
                        <ProductFilters />
                    </div>
                </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block w-full lg:w-1/4 xl:w-1/5">
            <ProductFilters />
          </aside>
          <main className="w-full lg:w-3/4 xl:w-4/5">
            {isLoading ? <ProductGridSkeleton /> : <ProductGrid products={products} />}
          </main>
        </div>
      </div>
    </div>
  );
}
