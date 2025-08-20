export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-headline mb-6">Product Details</h1>
      <p className="text-muted-foreground">
        This is where the details for product with ID: {params.id} will be displayed.
      </p>
    </div>
  );
}
