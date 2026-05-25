import Link from 'next/link';
import { ProductCard } from '@/app/components/ProductCard';
import { products } from '@/app/lib/products';

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32 bg-gradient-to-b from-emerald-50 to-transparent dark:from-emerald-950/30 dark:to-transparent rounded-3xl">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-black dark:text-white mb-6">
            Premium Grow Bags for Modern Agriculture
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            Discover our premium geofabric and HDPE grow bags designed to help your plants thrive. High-quality, durable, and sustainable solutions for all your farming and gardening needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg hover:shadow-xl"
            >
              Explore Products
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg border-2 border-emerald-600 text-emerald-600 dark:text-emerald-400 dark:border-emerald-400 font-semibold hover:bg-emerald-50 dark:hover:bg-slate-900 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
            Featured Products
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Check out some of our most popular products
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-700 text-black dark:text-white font-semibold hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-12 text-center">
          Why Choose Our Grow Bags?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-4">
          {[
            {
              title: 'Premium Quality',
              description:
                'Made from high-quality materials designed to last multiple growing seasons.',
              icon: '✨',
            },
            {
              title: 'Superior Drainage',
              description:
                'Engineered for optimal water drainage and root aeration.',
              icon: '💧',
            },
            {
              title: 'Sustainable',
              description:
                'Environmentally friendly materials that are reusable and durable.',
              icon: '🌱',
            },
          ].map((benefit, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-emerald-100 dark:border-emerald-900/30 p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-900 hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-8 sm:p-12 text-center shadow-xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to grow better plants?
          </h2>
          <p className="text-lg text-emerald-50 mb-8 max-w-2xl mx-auto">
            Explore our full range of premium grow bags and find the perfect solution for your plants.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-white text-emerald-600 font-semibold hover:bg-emerald-50 transition-colors shadow-lg"
          >
            Browse All Products
          </Link>
        </div>
      </section>
    </div>
  );
}
