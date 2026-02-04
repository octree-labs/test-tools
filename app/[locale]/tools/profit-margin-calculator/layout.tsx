import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Profit Margin Calculator - Gross, Operating & Net Margins",
  description: "Calculate gross profit margin, operating margin, and net profit margin instantly. Free online calculator for business owners and accountants.",
  keywords: [
    "profit margin calculator",
    "gross margin",
    "net margin",
    "operating margin",
    "markup calculator"
  ],
};

export default function ProfitMarginCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
