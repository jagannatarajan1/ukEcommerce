import { CheckoutClient } from "@/components/customer/CheckoutClient";
import { PageHeader } from "@/components/site/PageHeader";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <PageHeader
        eyebrow="Guest checkout"
        title="Delivery or collection details"
        description="Enter your details, choose delivery or collection, and place your order. Online payment will be added later."
      />
      <CheckoutClient />
    </main>
  );
}
