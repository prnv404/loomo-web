
"use client";

import Image from 'next/image';
import Link from 'next/link';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { products } from '@/lib/mock-data';

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Mock cart items for display
const cartItems = products.slice(0, 2).map((product) => ({
  ...product,
  quantity: 1,
}));

export default function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckoutClick = () => {
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Shopping Bag</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto -mx-6 px-6">
          {cartItems.length > 0 ? (
            <div className="flex flex-col gap-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <Image
                    src={item.images[0].src}
                    alt={item.images[0].alt}
                    width={80}
                    height={100}
                    className="rounded-md object-cover"
                  />
                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium">₹{item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <p className="text-muted-foreground">Your shopping bag is empty.</p>
            </div>
          )}
        </div>
        {cartItems.length > 0 && (
            <>
                <Separator />
                <SheetFooter className="grid gap-4">
                  <div className="flex justify-between font-medium">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" asChild><Link href="/cart">View Cart</Link></Button>
                      <Button asChild onClick={handleCheckoutClick}>
                        <Link href="/checkout">Checkout</Link>
                      </Button>
                  </div>
                </SheetFooter>
            </>
        )}
      </SheetContent>
    </Sheet>
  );
}
