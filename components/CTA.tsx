'use client';

import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DM_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { useTranslations } from 'next-intl';
import { siteConfig } from "@/lib/site-config";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

interface CTAProps {
  source?: string;
}

export function CTA({ source = "" }: CTAProps) {
  const t = useTranslations('cta');
  const trackingParam = source ? `?ref=${source}` : "";

  // Don't render if no CTA URL configured
  if (siteConfig.cta.primary.url === '#') {
    return null;
  }

  return (
    <div className="py-2">
      <div className="mx-auto max-w-4xl">
        <div className="relative rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 px-8 py-10">
          <div className="text-center space-y-6">
            <h2
              className={cn(
                "text-3xl font-medium text-gray-900",
                dmSans.className
              )}
            >
              {t('title')}
            </h2>

            <p className="text-gray-600 max-w-xl mx-auto">
              {t('description')}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" variant="gradient">
                <a 
                  href={`${siteConfig.cta.primary.url}${trackingParam}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  {siteConfig.cta.primary.text}
                </a>
              </Button>

              {siteConfig.cta.secondary.url !== '#' && (
                <Button asChild size="lg" variant="outline">
                  <a 
                    href={siteConfig.cta.secondary.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {siteConfig.cta.secondary.text}
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
