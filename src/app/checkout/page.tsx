
import Image from 'next/image';
import { products } from '@/lib/mock-data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Lock } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const cartItems = products.slice(0, 2);
const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
const shipping = 15.00;
const total = subtotal + shipping;

export default function CheckoutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="order-2 lg:order-1">
            <h1 className="text-3xl font-headline mb-6">Checkout</h1>

            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="e.g. +1 234 567 890" className="mt-1" />
                  </div>
                </div>
              </div>
              
              <Separator />

              <div>
                <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
                <div className="space-y-4">
                    <div>
                        <Label htmlFor="address">Address</Label>
                        <Input id="address" placeholder="Street Address, Apartment, Suite, etc." className="mt-1" />
                    </div>
                    <div>
                        <Label htmlFor="landmark">Landmark</Label>
                        <Input id="landmark" placeholder="e.g. Near the City Park" className="mt-1" />
                    </div>
                    <div>
                        <Label htmlFor="pincode">Pincode</Label>
                        <Input id="pincode" placeholder="e.g. 10001" className="mt-1" />
                    </div>
                </div>
              </div>
              
              <Separator />

              <div>
                <h2 className="text-xl font-semibold mb-4">Shipping Method</h2>
                <RadioGroup defaultValue="standard" className="space-y-2">
                    <div className="flex items-center space-x-2 p-4 border rounded-md">
                        <RadioGroupItem value="standard" id="standard" />
                        <Label htmlFor="standard" className="flex justify-between w-full font-normal">
                            <span>Standard Shipping (3-5 days)</span>
                            <span>₹15.00</span>
                        </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded-md">
                        <RadioGroupItem value="express" id="express" />
                        <Label htmlFor="express" className="flex justify-between w-full font-normal">
                            <span>Express Shipping (1-2 days)</span>
                            <span>₹30.00</span>
                        </Label>
                    </div>
                </RadioGroup>
              </div>
            </div>

            <Button size="lg" className="w-full mt-8 text-lg py-6">
                <Lock className="mr-2 h-5 w-5" />
                Place Order
            </Button>
          </div>

          <div className="order-1 lg:order-2 bg-primary/5 rounded-lg p-6 lg:p-8 h-fit">
            <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>
            
            <div className="space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="relative w-20 h-24 rounded-md overflow-hidden border">
                    <Image 
                      src={item.images[0].src} 
                      alt={item.images[0].alt}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground h-6 w-6 rounded-full flex items-center justify-center text-sm font-medium">1</span>
                  </div>
                  <div className="flex-grow">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.brand}</p>
                  </div>
                  <p className="font-medium">₹{item.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
            
            <Separator className="my-6" />

            <div className="space-y-2">
                <div className="flex justify-between">
                    <p className="text-muted-foreground">Subtotal</p>
                    <p className="font-medium">₹{subtotal.toFixed(2)}</p>
                </div>
                <div className="flex justify-between">
                    <p className="text-muted-foreground">Shipping</p>
                    <p className="font-medium">₹{shipping.toFixed(2)}</p>
                </div>
            </div>
            
            <Separator className="my-6" />

            <div className="flex justify-between font-semibold text-xl">
                <p>Total</p>
                <p>₹{total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
