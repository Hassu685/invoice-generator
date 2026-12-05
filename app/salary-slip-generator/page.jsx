import Link from "next/link";
import SalarySlipTool from "@/components/SalarySlipTool";
import Footer from "@/components/Footer";
import { absoluteUrl } from "@/lib/siteConfig";

const URL_ = absoluteUrl("/salary-slip-generator");

export const metadata = {
  title: "Free Salary Slip Generator — Create PDF Pay Slips Online | Invoice Tools Hub",
  description:
    "Create a professional salary slip online for free. Add earnings and deductions, see the net salary instantly, and save as PDF. Works for PKR, INR, BDT and more. No sign-up.",
  alternates: { canonical: URL_ },
  openGraph: {
    title: "Free Salary Slip Generator — Create PDF Pay Slips Online",
    description: "Add earnings and deductions, get the net salary, and save a PDF pay slip. No sign-up.",
    url: URL_,
    type: "website",
  },
};

const FAQ = [
  ["What is a salary slip?", "A salary slip (pay slip) is a document an employer gives an employee each month showing gross salary, deductions such as tax and provident fund, and the net amount paid."],
  ["Is this salary slip generator free?", "Yes. It is free, needs no sign-up, and your data stays in your browser."],
  ["How do I download the salary slip as a PDF?", "Click the Download / Print PDF button and choose “Save as PDF” as the destination in the print window."],
  ["How is net salary calculated?", "Net salary = total earnings (gross salary) minus total deductions."],
  ["Can I use it for Pakistan, India or Bangladesh?", "Yes. Choose PKR, INR or BDT, and add allowances and deductions that match your payroll, such as house rent, medical, income tax or provident fund."],
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Salary Slip Generator",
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

export default function SalarySlipPage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <nav className="text-sm mb-6" style={{ color: "#6b7280" }}>
          <Link href="/" style={{ fontWeight: 600, color: "#1c2541" }}>Invoice Tools Hub</Link> · <Link href="/blog">Blog</Link> · <Link href="/about">About</Link>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: "#1c2541" }}>
          Free Salary Slip Generator
        </h1>
        <p className="mb-8 max-w-2xl" style={{ color: "#4b5563" }}>
          Fill in the employee and company details, add earnings and deductions, and get a clean
          salary slip with the net pay worked out for you. Save it as a PDF in one click. No sign-up.
        </p>

        <SalarySlipTool />

        <section className="mt-14 max-w-3xl space-y-4" style={{ color: "#374151" }}>
          <h2 className="text-2xl font-semibold" style={{ color: "#1c2541" }}>What goes on a salary slip?</h2>
          <p>
            A good salary slip lists the company and employee details, the pay month, every earning
            (basic salary, house rent, medical, transport and other allowances), every deduction
            (income tax, provident fund, loans), and the final net salary. It helps employees prove
            income for loans, visas and rentals, and helps small businesses keep clear payroll records.
          </p>
          <h2 className="text-2xl font-semibold" style={{ color: "#1c2541" }}>How to make a salary slip</h2>
          <ol className="list-decimal pl-6 space-y-1">
            <li>Choose the currency and salary month.</li>
            <li>Enter the company and employee details.</li>
            <li>Add each earning and deduction with its amount.</li>
            <li>Check the net salary in the preview.</li>
            <li>Click Download / Print PDF and save the file.</li>
          </ol>
          <p>
            Need to bill a client instead? Try our <Link href="/" style={{ color: "#2e7d6b", fontWeight: 600 }}>free invoice generator</Link>.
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