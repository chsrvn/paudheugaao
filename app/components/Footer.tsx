'use client';

import Link from 'next/link';
import { WHATSAPP_NUMBER } from '@/app/lib/constants';

export function Footer() {
  return (
    <footer className="border-t border-emerald-100 bg-white dark:border-emerald-900 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent mb-2">
              GrowBags
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Premium geofabric and HDPE grow bags for modern agriculture and
              gardening.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products"
                  className="text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white text-sm"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold text-teal-600 dark:text-teal-400 mb-4">
              Contact Us
            </h4>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white text-sm flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.869 1.171c-1.493.807-2.786 1.962-3.756 3.355C2.4 10.494 2 12.31 2 12.996c0 1.686.325 3.33.94 4.881C3.555 18.428 4.565 19.8 5.76 20.847c1.196 1.047 2.597 1.957 4.15 2.638 1.554.682 3.237 1.023 4.986 1.023 4.412 0 8.387-1.077 11.177-3.21 2.79-2.132 4.623-5.062 5.228-8.02.605-2.958.437-5.708-.358-8.05-.795-2.343-2.236-4.393-4.222-5.944-1.987-1.551-4.405-2.627-7.051-3.09a11.873 11.873 0 00-3.87-.277c-3.195.288-6.118 1.493-8.388 3.583"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-emerald-100 dark:border-emerald-900">
          <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} GrowBags. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
