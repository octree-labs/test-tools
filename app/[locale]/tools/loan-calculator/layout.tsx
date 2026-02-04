import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Loan Calculator - Monthly Payment & Amortization",
  description: "Calculate your loan monthly payment, total interest, and amortization schedule. Free calculator for mortgages, car loans, and personal loans.",
  keywords: [
    "loan calculator",
    "mortgage calculator",
    "monthly payment calculator",
    "amortization calculator"
  ],
};

export default function LoanCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
