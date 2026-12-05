"use client";

import Header from "@/components/Header";

// Same Header as the rest of the site, plus a Download PDF button on the right.
// Print CSS in SalarySlipTool makes the browser print only the salary slip.
export default function SalaryHeader() {
  const download = (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-md bg-stamp text-paper text-xs sm:text-sm font-semibold hover:bg-stamp-dark transition-colors whitespace-nowrap"
    >
      ⬇ Download PDF
    </button>
  );

  return <Header right={download} downloadButton={download} />;
}
