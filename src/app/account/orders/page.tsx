
import { products } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const orders = [
  {
    id: 'ORD-001',
    date: 'June 15, 2024',
    status: 'Delivered',
    total: 395.0,
    items: products.slice(0, 2),
  },
  {
    id: 'ORD-002',
    date: 'May 28, 2024',
    status: 'Cancelled',
    total: 190.0,
    items: products.slice(5, 6),
  },
];

export default function OrdersPage() {
  return (
    <div>
      <h1 className="text-3xl font-headline mb-6">My Orders</h1>
      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader className="flex flex-row justify-between items-start">
                <div>
                  <CardTitle className="text-lg">Order {order.id}</CardTitle>
                  <CardDescription>Date: {order.date}</CardDescription>
                </div>
                <Badge
                  variant={
                    order.status === 'Delivered'
                      ? 'secondary'
                      : order.status === 'Cancelled'
                      ? 'destructive'
                      : 'default'
                  }
                  className="capitalize"
                >
                  {order.status}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      <Image
                        src={item.images[0].src}
                        alt={item.images[0].alt}
                        width={64}
                        height={80}
                        className="rounded-md object-cover"
                      />
                      <div className="flex-grow">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.brand}</p>
                      </div>
                      <p className="font-medium">₹{item.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
                <p className="font-semibold">Total: ₹{order.total.toFixed(2)}</p>
                <Button variant="outline" size="sm">View Details</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border rounded-lg">
          <p className="text-muted-foreground">You haven't placed any orders yet.</p>
          <Button asChild className="mt-4">
            <Link href="/">Start Shopping</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
