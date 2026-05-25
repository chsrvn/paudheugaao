'use client';

import Image from 'next/image';
import { Product } from '@/app/lib/products';
import { WHATSAPP_MESSAGE_TEMPLATE } from '@/app/lib/constants';
import { openWhatsApp } from '@/app/lib/whatsapp';

interface ProductCardProps {
  product: Product;
  onViewDetails?: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const handleBuyClick = () => {
    const message = WHATSAPP_MESSAGE_TEMPLATE(product.name);
    openWhatsApp(message);
  };

  return (
    <div className="rounded-xl border border-emerald-100 dark:border-emerald-900/30 bg-white dark:bg-slate-800 p-4 shadow-md dark:shadow-lg hover:shadow-lg dark:hover:shadow-xl hover:border-emerald-300 dark:hover:border-emerald-700 transition-all">
      {/* Product Image */}
      <div className="relative h-48 w-full overflow-hidden rounded-lg bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-slate-700 dark:to-slate-600 mb-4">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-black dark:text-white">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {product.description}
          </p>
        </div>

        {/* Specs */}
        <div className="text-xs text-gray-600 dark:text-gray-400 space-y-2">
          {product.type === 'geofabric' ? (
            <>
              <p>
                <span className="font-medium">GSM:</span> {product.gsm}
              </p>
              <p>
                <span className="font-medium">Colors:</span>{' '}
                {product.colors.join(', ')}
              </p>
              <div>
                <div className="flex flex-wrap gap-2 mt-1">
                  {product.sizes.map((s, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-100"
                    >
                      {s.value}
                    </span>
                  ))}
                </div>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Sizes in inches</p>
              </div>
            </>
          ) : (
            <>
              <p>
                <span className="font-medium">Thickness:</span>{' '}
                {product.thicknesses.join(', ')}µ
              </p>
              <div>
                <div className="flex flex-wrap gap-2 mt-1">
                  {product.sizes.map((s, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-100"
                    >
                      {s.value}
                    </span>
                  ))}
                </div>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Sizes in inches</p>
              </div>
            </>
          )}
        </div>

        {/* Benefits Preview */}
        <div className="text-xs">
          <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">
            Benefits:
          </p>
          <ul className="space-y-1">
            {product.benefits.slice(0, 2).map((benefit, idx) => (
              <li key={idx} className="text-gray-600 dark:text-gray-400">
                • {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          {onViewDetails && (
            <button
              onClick={() => onViewDetails(product)}
              className="flex-1 rounded-lg border border-emerald-300 dark:border-emerald-700 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-slate-700 transition-colors"
            >
              View Details
            </button>
          )}
          <button
            onClick={handleBuyClick}
            className="flex-1 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 py-2 text-sm font-medium text-white hover:from-emerald-700 hover:to-teal-700 flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
          >
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.869 1.171c-1.493.807-2.786 1.962-3.756 3.355C2.4 10.494 2 12.31 2 12.996c0 1.686.325 3.33.94 4.881C3.555 18.428 4.565 19.8 5.76 20.847c1.196 1.047 2.597 1.957 4.15 2.638 1.554.682 3.237 1.023 4.986 1.023 4.412 0 8.387-1.077 11.177-3.21 2.79-2.132 4.623-5.062 5.228-8.02.605-2.958.437-5.708-.358-8.05-.795-2.343-2.236-4.393-4.222-5.944-1.987-1.551-4.405-2.627-7.051-3.09a11.873 11.873 0 00-3.87-.277c-3.195.288-6.118 1.493-8.388 3.583" />
            </svg>
            Buy
          </button>
        </div>
      </div>
    </div>
  );
}
