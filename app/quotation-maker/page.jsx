import Link from "next/link";
import QuotationTool from "@/components/QuotationTool";
import ToolHeader from "@/components/ToolHeader";
import Footer from "@/components/Footer";
import { absoluteUrl } from "@/lib/siteConfig";

const URL_ = absoluteUrl("/quotation-maker");

export const metadata = {
  title: "Free Quotation Maker — Create PDF Quotes Online | Invoice Tools Hub",
  description:
    "Make a professional quotation online for free. Add items, discount and tax, set a validity date, and save as PDF. Works for PKR, INR, BDT and more. No sign-up.",
  alternates: { canonical: URL_ },
  openGraph: {
    title: "Free Quotation Maker — Create PDF Quotes Online",
    description: "Add items, discount and tax, and save a professional quotation as PDF. No sign-up.",
    url: URL_,
    type: "website",
  },
};

const FAQ = [
  ["What is a quotation?", "A quotation (or quote) is a document where a seller offers a price for goods or services before the work starts. If the client accepts it, the work goes ahead and an invoice is sent later."],
  ["Is this quotation maker free?", "Yes. It is free, needs no sign-up, and your data stays in your browser."],
  ["How do I save the quotation as a PDF?", "Click Download / Print PDF and choose “Save as PDF” as the destination in the print window."],
  ["What is the difference between a quotation and an invoice?", "A quotation is an offer of a price before work begins. An invoice is a request for payment after the work is done or goods are delivered."],
  ["How long should a quotation be valid?", "Most businesses use 7 to 30 days. Prices can change, so always put a clear “valid until” date on the quote."],
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Quotation Maker",
    url: URL_,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

export default function QuotationPage() {
  return (
    <main className="min-h-screen">
      <ToolHeader />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: "#1c2541" }}>
          Free Quotation Maker
        </h1>
        <p className="mb-8 max-w-2xl" style={{ color: "#4b5563" }}>
          Add your client and items, set a validity date, and get a clean quotation with the total
          worked out for you. Save it as a PDF in one click. No sign-up.
        </p>

        <QuotationTool />

        <section className="mt-14 max-w-3xl space-y-4" style={{ color: "#374151" }}>
          <h2 className="text-2xl font-semibold" style={{ color: "#1c2541" }}>What goes in a quotation?</h2>
          <p>
            A good quotation shows who it is from and for, a quotation number and date, a clear list
            of items or services with quantity and price, any discount or tax, the total, how long
            the price is valid, and your payment and delivery terms. A clear quote avoids arguments
            later and helps the client say yes faster.
          </p>
          <h2 className="text-2xl font-semibold" style={{ color: "#1c2541" }}>How to make a quotation</h2>
          <ol className="list-decimal pl-6 space-y-1">
            <li>Choose the currency and enter the quotation number and dates.</li>
            <li>Add your business details and your client&apos;s details.</li>
            <li>List each item or service with quantity and rate.</li>
            <li>Add discount, tax, and your terms.</li>
            <li>Click Download / Print PDF and save the file.</li>
          </ol>
          <p>
            Not sure whether you need a quote or an invoice? Read{" "}
            <Link href="/blog/quotation-vs-invoice" style={{ color: "#2e7d6b", fontWeight: 600 }}>quotation vs invoice</Link>.
            When the client accepts, create the bill with our{" "}
            <Link href="/" style={{ color: "#2e7d6b", fontWeight: 600 }}>free invoice generator</Link>.
          </p>

          <h2 className="text-2xl font-semibold pt-4" style={{ color: "#1c2541" }}>Frequently asked questions</h2>
          {FAQ.map(([q, a]) => (
            <div key={q}>
              <h3 className="font-semibold" style={{ color: "#1c2541" }}>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </section>
      </div>
      <Footer />
    </main>
  );
}
