import Link from 'next/link';
import { LoomoLogo } from '@/components/shared/icons';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const footerLinks = {
  shop: [
    { href: '#', label: 'New Arrivals' },
    { href: '#', label: 'Clothing' },
    { href: '#', label: 'Accessories' },
    { href: '#', label: 'Sale' },
  ],
  help: [
    { href: '#', label: 'Contact Us' },
    { href: '#', label: 'FAQ' },
    { href: '#', label: 'Shipping & Returns' },
    { href: '#', label: 'Order Tracking' },
  ],
  company: [
    { href: '#', label: 'About Us' },
    { href: '#', label: 'Careers' },
    { href: '#', label: 'Store Locator' },
    { href: '#', label: 'Privacy Policy' },
  ],
};

const SocialIcon = ({ children }: { children: React.ReactNode }) => (
  <a href="#" className="text-muted-foreground hover:text-foreground">
    {children}
  </a>
);

export default function Footer() {
  return (
    <footer className="bg-primary/5 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <LoomoLogo className="h-7 w-auto" />
            <p className="text-sm text-muted-foreground">
              Timeless elegance for the modern individual.
            </p>
          </div>

          <div>
            <h3 className="font-headline text-lg mb-4">Shop</h3>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg mb-4">Help</h3>
            <ul className="space-y-2">
              {footerLinks.help.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Loomo. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <SocialIcon>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
            </SocialIcon>
            <SocialIcon>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </SocialIcon>
            <SocialIcon>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 9.6 0 1.6-.4 3.2-.9 4.8-.5 1.7-1.1 3.2-2.1 4.6-1.4 1.9-3.2 3.4-5.2 4.3-.9.4-1.8.8-2.8 1.1-1.3.4-2.7.6-4.1.6h-1.3c-1.4 0-2.7-.2-4-.5-.9-.3-1.8-.6-2.7-1-1.9-.9-3.6-2.2-5-3.8-.9-1-1.7-2.1-2.4-3.3-.6-1.1-1.1-2.3-1.4-3.5-.3-1.2-.5-2.5-.5-3.8 0-2.3.5-4.5 1.4-6.5C3.8 5.4 5.3 3.8 7.1 2.7c1.3-.8 2.8-1.5 4.3-1.9.7-.2 1.4-.3 2.1-.4.7-.1 1.4-.1 2.1-.1h.2c.4.1.7.1 1.1.2.9.1 1.8.3 2.6.5.5.2.9.4 1.4.6.5.2 1 .5 1.5.8.3.2.6.4.9.7.2.2.4.4.6.6.2.2.4.5.5.7.2.3.4.6.5.9.2.4.4.8.5 1.2.2.7.3 1.5.3 2.2 0 .7-.1 1.4-.3 2.1-.1.5-.2 1-.4 1.5s-.4.9-.7 1.3c-.3.4-.6.8-1 1.1-.5.5-1 .9-1.5 1.3-.6.4-1.2.8-1.9 1.1-.7.3-1.4.6-2.2.7-.7.2-1.5.3-2.2.3-.8.1-1.6.1-2.4 0-.8-.1-1.6-.2-2.3-.4-.7-.2-1.4-.4-2-.7-.6-.3-1.2-.6-1.8-.9-.5-.3-.9-.7-1.3-1-.4-.3-.7-.7-1-1-.3-.3-.5-.7-.7-1-.2-.3-.3-.6-.4-.9-.1-.3-.2-.6-.2-.9-.1-.3-.1-.6-.1-.9 0-.3.1-.6.1-.9s.1-.6.2-.8c.1-.3.2-.5.3-.8.1-.2.3-.4.4-.6.2-.2.3-.4.5-.6.1-.2.3-.3.4-.5.1-.1.3-.3.4-.4.1-.1.2-.2.3-.3.1-.1.2-.2.3-.3.1-.1.2-.2.3-.2.1 0 .2-.1.3-.1h.1c.1 0 .2 0 .3-.1.1 0 .2 0 .3 0 .1 0 .2 0 .3 0 .1 0 .2 0 .3 0h.8c.8 0 1.7.1 2.5.3.8.2 1.5.5 2.2.8.7.3 1.4.7 2 1.1.6.4 1.2.9 1.8 1.4.5.5 1 1.1 1.5 1.7.4.6.8 1.2 1.1 1.9.3.7.6 1.4.8 2.1.2.7.3 1.5.3 2.2z"></path></svg>
            </SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  );
}
