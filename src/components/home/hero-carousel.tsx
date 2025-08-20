
"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "../ui/button";
import { products } from "@/lib/mock-data";
import { Badge } from "../ui/badge";
import CountdownTimer from "../product/countdown-timer";

const heroProducts = products.slice(0, 3);

export function HeroCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent>
        {heroProducts.map((product) => {
           const hasSale = !!product.originalPrice && product.originalPrice > product.price;
          return (
          <CarouselItem key={product.id}>
            <div className="relative aspect-[3/4] md:aspect-[2.4/1] overflow-hidden">
              <Link href={`/product/${product.id}`}>
                <Image
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  data-ai-hint={product.images[0]['data-ai-hint']}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  {hasSale && <Badge variant="destructive">SALE</Badge>}
                  {hasSale && product.offerEndDate && (
                    <div className="bg-background/20 backdrop-blur-sm text-white py-1 px-2.5 rounded-full">
                        <CountdownTimer endDate={product.offerEndDate} />
                    </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <h2 className="text-3xl md:text-5xl font-headline mb-4">
                    {product.brand}: {product.name}
                  </h2>
                  <div className="flex items-center gap-4 flex-wrap">
                    <Button size="lg">Shop Now</Button>
                  </div>
                </div>
              </Link>
            </div>
          </CarouselItem>
        )})}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex" />
      <CarouselNext className="hidden md:flex" />
    </Carousel>
  );
}
