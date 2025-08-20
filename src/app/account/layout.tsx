
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const accountNav = [
  { name: 'My Details', href: '/account' },
  { name: 'Orders', href: '/account/orders' },
  { name: 'Wishlist', href: '/account/wishlist' },
];

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <h2 className="text-xl font-headline mb-6">My Account</h2>
          <nav className="flex flex-col space-y-2">
            {accountNav.map((item) => (
              <Link key={item.name} href={item.href} legacyBehavior>
                <a
                  className={cn(
                    'px-4 py-2 rounded-md text-sm font-medium',
                    pathname === item.href
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent'
                  )}
                >
                  {item.name}
                </a>
              </Link>
            ))}
             <Separator className="my-2" />
             <Button variant="ghost" className="justify-start px-4">Sign Out</Button>
          </nav>
        </aside>
        <main className="md:col-span-3">{children}</main>
      </div>
    </div>
  );
}
