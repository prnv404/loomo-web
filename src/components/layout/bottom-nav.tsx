
"use client";

import Link from 'next/link';
import { Home, ShoppingBag, User } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useSheet } from '@/hooks/use-sheet';
import CartDrawer from '../cart/cart-drawer';
import React from 'react';

export default function BottomNav() {
  const pathname = usePathname();
  const { open: cartOpen, setOpen: setCartOpen } = useSheet();

  const navItems = [
    { href: '/', label: 'Explore', icon: Home },
    { href: '/cart-action', label: 'Bag', icon: ShoppingBag },
    { href: '/account', label: 'Account', icon: User },
  ];

  return (
    <>
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t z-50">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            if (item.href === '/cart-action') {
              return (
                <button
                  key={item.label}
                  onClick={() => setCartOpen(true)}
                  className="flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 text-xs',
                  isActive ? 'text-foreground font-medium' : 'text-muted-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
