'use client';

import Image from 'next/image';
import { Product } from '@/app/lib/products';
import { WHATSAPP_MESSAGE_TEMPLATE } from '@/app/lib/constants';
import { openWhatsApp } from '@/app/lib/whatsapp';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const handleBuyClick = () => {
    const message = WHATSAPP_MESSAGE_TEMPLATE(product.name);
    openWhatsApp(message);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-emerald-100 dark:border-emerald-900/30">
        {/* Close Button */}
        <div className="sticky top-0 flex justify-between items-center p-6 border-b border-emerald-100 dark:border-emerald-900/30 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-800">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
            {product.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black dark:hover:text-white transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Product Image */}
          <div className="relative h-64 w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
              Description
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {product.description}
            </p>
          </div>

          {/* Specifications */}
          <div>
            <h3 className="text-lg font-semibold text-black dark:text-white mb-4">
              Specifications
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {product.type === 'geofabric' ? (
                <>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Material Weight
                    </p>
                    <p className="text-lg font-semibold text-black dark:text-white">
                      {product.gsm} GSM
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Available Colors
                    </p>
                    <div className="flex gap-2 mt-2">
                      {product.colors.map((color) => (
                        <div
                          key={color}
                          className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-sm text-black dark:text-white"
                        >
                          {color}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Available Sizes
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {product.sizes.map((size) => (
                        <div
                          key={`${size.value}-${size.unit}`}
                          className="px-3 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-sm text-black dark:text-white"
                        >
                          {size.value}
                          {size.unit}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Thickness
                    </p>
                    <div className="flex gap-2 mt-2">
                      {product.thicknesses.map((thickness) => (
                        <div
                          key={thickness}
                          className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-sm text-black dark:text-white"
                        >
                          {thickness}µ
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Available Sizes
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {product.sizes.map((size) => (
                        <div
                          key={`${size.value}-${size.unit}`}
                          className="px-3 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-sm text-black dark:text-white"
                        >
                          {size.value}
                          {size.unit}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="text-lg font-semibold text-black dark:text-white mb-3">
              Key Benefits
            </h3>
            <ul className="space-y-2">
              {product.benefits.map((benefit, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-gray-600 dark:text-gray-400"
                >
                  <svg
                    className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-emerald-100 dark:border-emerald-900/30">
            <button
              onClick={onClose}
              className="flex-1 rounded-lg border border-emerald-300 dark:border-emerald-700 py-3 font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-slate-700 transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleBuyClick}
              className="flex-1 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 py-3 font-medium text-white hover:from-emerald-700 hover:to-teal-700 flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.869 1.171c-1.493.807-2.786 1.962-3.756 3.355C2.4 10.494 2 12.31 2 12.996c0 1.686.325 3.33.94 4.881C3.555 18.428 4.565 19.8 5.76 20.847c1.196 1.047 2.597 1.957 4.15 2.638 1.554.682 3.237 1.023 4.986 1.023 4.412 0 8.387-1.077 11.177-3.21 2.79-2.132 4.623-5.062 5.228-8.02.605-2.958.437-5.708-.358-8.05-.795-2.343-2.236-4.393-4.222-5.944-1.987-1.551-4.405-2.627-7.051-3.09a11.873 11.873 0 00-3.87-.277c-3.195.288-6.118 1.493-8.388 3.583" />
              </svg>
              Buy on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
