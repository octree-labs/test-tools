'use client';

import Link from "next/link";
import Image from "next/image";
import { DM_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useTranslations } from 'next-intl';
import { siteConfig } from "@/lib/site-config";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function Header() {
  const t = useTranslations('nav');

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image 
              src="/logo.png" 
              alt={siteConfig.name} 
              width={32} 
              height={32}
              className="h-8 w-8"
            />
            <span
              className={cn(
                "text-lg font-medium tracking-tight text-neutral-900",
                dmSans.className
              )}
            >
              {siteConfig.name}
            </span>
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              {t('tools')}
            </Link>
          </div>

          {/* CTA */}
          {siteConfig.cta.primary.url !== '#' && (
            <Button asChild variant="gradient">
              <a
                href={siteConfig.cta.primary.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {siteConfig.cta.primary.text}
              </a>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
