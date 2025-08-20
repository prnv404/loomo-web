
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Badge } from '../ui/badge';
import React from 'react';
import CountdownTimer from './countdown-timer';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const hasSale = !!product.originalPrice && product.originalPrice > product.price;

  return (
    <Card 
      className={cn('overflow-hidden group border-none shadow-none rounded-lg flex flex-col', className)}
    >
      <CardHeader className="p-0 relative">
        <div className="aspect-[3/4] overflow-hidden">
          <Link href={`/product/${product.id}`}>
            <Image
              src={product.images[0].src}
              alt={product.images[0].alt}
              data-ai-hint={product.images[0]['data-ai-hint']}
              width={600}
              height={800}
              className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
        </div>
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {hasSale && <Badge variant="destructive">SALE</Badge>}
        </div>
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="icon" variant="outline" className="h-9 w-9 bg-background/80 hover:bg-background">
            <Heart className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="outline" className="h-9 w-9 bg-background/80 hover:bg-background">
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <p className="text-sm text-muted-foreground">{product.brand}</p>
        <h3 className="font-medium text-base leading-snug mt-1">
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex flex-col items-start gap-3">
        <div className="w-full flex justify-between items-center">
            <div className="flex items-baseline gap-2 flex-wrap">
                <p className="font-semibold text-lg">₹{product.price.toFixed(2)}</p>
                {hasSale && (
                  <p className="text-sm text-muted-foreground line-through">₹{product.originalPrice?.toFixed(2)}</p>
                )}
            </div>
            <Button size="sm" className="sm:h-9 sm:w-9 sm:px-0 px-3 shrink-0">
                <ShoppingBag className="h-4 w-4" />
                <span className="sm:hidden ml-2">Add to Bag</span>
            </Button>
        </div>
        {hasSale && product.offerEndDate && <CountdownTimer endDate={product.offerEndDate} />}
      </CardFooter>
    </Card>
  );
}
