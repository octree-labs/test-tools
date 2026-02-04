'use client';

import Link from "next/link";
import Image from "next/image";
import { DM_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { useTranslations } from 'next-intl';
import { siteConfig } from "@/lib/site-config";
import { tools } from "@/lib/tools";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo and Company Info */}
          <div className="col-span-1 lg:col-span-2">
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
                  "text-xl font-medium tracking-tight text-neutral-900",
                  dmSans.className
                )}
              >
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 text-sm text-gray-600 max-w-md">
              {siteConfig.description}
            </p>
          </div>

          {/* Tools */}
          {tools.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900">{t('tools')}</h3>
              <ul className="mt-4 space-y-3">
                {tools.slice(0, 6).map((tool) => (
                  <li key={tool.id}>
                    <Link
                      href={tool.href}
                      className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      {tool.title}
                    </Link>
                  </li>
                ))}
                {tools.length > 6 && (
                  <li>
                    <Link
                      href="/"
                      className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                    >
                      {t('viewAll')}
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          )}

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">{t('links')}</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {t('home')}
                </Link>
              </li>
              {siteConfig.cta.primary.url !== '#' && (
                <li>
                  <a
                    href={siteConfig.cta.primary.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {siteConfig.cta.primary.text}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {siteConfig.name}. {t('allRightsReserved')}
          </p>
        </div>
      </div>
    </footer>
  );
}
