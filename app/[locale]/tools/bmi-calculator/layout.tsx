import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free BMI Calculator - Body Mass Index & Healthy Weight",
  description: "Calculate your Body Mass Index (BMI) instantly. Find out if you're underweight, normal weight, overweight, or obese with our free BMI calculator.",
  keywords: [
    "bmi calculator",
    "body mass index",
    "healthy weight calculator",
    "bmi chart",
    "weight calculator"
  ],
};

export default function BmiCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
