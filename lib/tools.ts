import {
  Calculator,
  Sparkles,
  ArrowRightLeft,
  CheckCircle,
  type LucideIcon,
} from "lucide-react";

export interface Tool {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  type: 'calculator' | 'generator' | 'converter' | 'checker';
}

/**
 * Tools list - This will be populated by the generator
 * Each tool added by the generator will be appended here
 */
export const tools: Tool[] = [
  {
    id: "profit-margin-calculator",
    title: "Profit Margin Calculator",
    description: "Calculate gross, operating, and net profit margins",
    href: "/tools/profit-margin-calculator",
    icon: Calculator,
    type: "calculator",
  },
  {
    id: "loan-calculator",
    title: "Loan Calculator",
    description: "Calculate monthly payments, total interest, and amortization schedule",
    href: "/tools/loan-calculator",
    icon: Calculator,
    type: "calculator",
  },
  {
    id: "bmi-calculator",
    title: "BMI Calculator",
    description: "Calculate Body Mass Index and understand your weight category",
    href: "/tools/bmi-calculator",
    icon: Calculator,
    type: "calculator",
  },
  // Tools will be added here by the generator
  // Example:
  // {
  //   id: "roi-calculator",
  //   title: "ROI Calculator",
  //   description: "Calculate return on investment",
  //   href: "/tools/roi-calculator",
  //   icon: Calculator,
  //   type: "calculator",
  // },
];

/**
 * Get icon for tool type
 */
export function getToolIcon(type: Tool['type']): LucideIcon {
  switch (type) {
    case 'calculator':
      return Calculator;
    case 'generator':
      return Sparkles;
    case 'converter':
      return ArrowRightLeft;
    case 'checker':
      return CheckCircle;
    default:
      return Calculator;
  }
}
