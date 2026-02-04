'use client';

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CTA } from '@/components/CTA';

export default function ProfitMarginCalculator() {
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = () => {
    // TODO: Implement calculator logic
    setResult('Result will appear here');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Tools</span>
          </Link>
          <h1 className="text-3xl font-semibold text-gray-900">Profit Margin Calculator</h1>
          <p className="mt-2 text-gray-600">Calculate gross, operating, and net profit margins</p>
        </div>

        <Card className="p-6">
          <div className="grid gap-4 md:grid-cols-2">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Total Revenue</label>
            <input
              type="number"
              placeholder="100000"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cost of Goods Sold (COGS)</label>
            <input
              type="number"
              placeholder="40000"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Operating Expenses</label>
            <input
              type="number"
              placeholder="20000"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Taxes & Other Expenses</label>
            <input
              type="number"
              placeholder="10000"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary focus:outline-none"
            />
          </div>
          </div>

          <Button onClick={handleSubmit} className="mt-6 w-full" variant="gradient">
            Calculate
          </Button>

          {result && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">Result:</p>
              <p className="text-lg font-medium text-green-900">{result}</p>
            </div>
          )}
        </Card>

        <div className="mt-12">
          <CTA source="tools:profit-margin-calculator" />
        </div>
      </div>
    </div>
  );
}
