import { ContactForm } from "./ContactForm";

interface DemoRequestFormProps {
  products: { slug: string; name: string }[];
  productSlug?: string;
}

/** Consultation request: the contact flow fixed to "Free Consultation", with the service preselected. */
export function DemoRequestForm({ products, productSlug }: DemoRequestFormProps) {
  return <ContactForm variant="demo" products={products} defaultProduct={productSlug} defaultInquiryType="demo" />;
}
