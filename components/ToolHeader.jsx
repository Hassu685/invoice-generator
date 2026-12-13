"use client";

import Header from "@/components/Header";
import InstallAppButton from "@/components/InstallAppButton";

// Shared header for the tool pages (Salary Slip, Quotation Maker):
// same site Header + Install App + Download PDF (browser print -> Save as PDF).
export default function ToolHeader() {
  const download = (
    <button
      type="button"
      onClick={() => window.print()}
      className="flex items-center gap-1.5 bg-stamp hover:bg-stamp-dark text-paper font-medium text-sm px-3 sm:px-5 py-2.5 rounded-md transition-colors shadow-sm whitespace-nowrap shrink-0"
    >
      <span aria-hidden="true">⬇</span>
      <span>Download PDF</span>
    </button>
  );

  return (
    <Header
      right={
        <>
          <InstallAppButton />
          {download}
        </>
      }
      downloadButton={download}
      mobileExtra={<InstallAppButton />}
    />
  );
}
