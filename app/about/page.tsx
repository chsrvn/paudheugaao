export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent mb-4">
          About GrowBags
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Learn about our mission and commitment to quality
        </p>
      </section>

      {/* Company Mission */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
              We are dedicated to providing premium grow bags that help farmers,
              gardeners, and agricultural professionals achieve exceptional plant
              growth and crop yields.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Our products are designed with sustainability in mind, combining
              durability, functionality, and environmental responsibility.
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900 dark:to-blue-900 rounded-lg h-64 flex items-center justify-center">
            <div className="text-6xl">🌱</div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-3xl font-bold text-black dark:text-white mb-12 text-center bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
          Why Choose Our Products?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'Premium Quality',
              description:
                'Our grow bags are manufactured using high-grade materials that ensure long-lasting performance and superior durability.',
            },
            {
              title: 'Expert Crafted',
              description:
                'Each product is carefully designed and tested to meet the highest standards of quality and functionality.',
            },
            {
              title: 'Sustainable Solutions',
              description:
                'We prioritize environmental responsibility by using recyclable and reusable materials in all our products.',
            },
            {
              title: 'Optimal Growth',
              description:
                'Our geofabric and HDPE bags are engineered to promote healthy root development and optimal plant growth.',
            },
            {
              title: 'Cost-Effective',
              description:
                'Get premium quality at competitive prices. Our products offer excellent value for your investment.',
            },
            {
              title: 'Trusted by Professionals',
              description:
                'Agriculture experts and professional farmers trust our products for their farming and gardening needs.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-emerald-100 dark:border-emerald-900/30 p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-900 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-emerald-600 dark:text-emerald-400 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Products Overview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-3xl font-bold text-black dark:text-white mb-12 text-center bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
          Our Product Range
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-900 border border-emerald-100 dark:border-emerald-900/30 p-8">
            <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-4">
              Geofabric Grow Bags
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Premium 400 GSM geofabric bags available in multiple sizes and
              colors. Perfect for plant growth, root aeration, and long-term use.
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• Standard (4x4, 6x6, 8x8, 10x10, 12x12)</li>
              <li>• Large (15x15, 16x16, 18x18, 24x24)</li>
              <li>• Multiple color options</li>
              <li>• Excellent drainage</li>
            </ul>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-800 dark:to-slate-900 border border-teal-100 dark:border-teal-900/30 p-8">
            <h3 className="text-2xl font-bold text-teal-600 dark:text-teal-400 mb-4">
              HDPE Grow Bags
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Durable HDPE bags with varying thickness options (170GSM, 230GSM, 270GSM)
              for different plant sizes and growing requirements.
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• Thin (170GSM) - Seedlings</li>
              <li>• Standard (230GSM) - General use</li>
              <li>• Heavy-duty (270GSM) - Commercial</li>
              <li>• UV resistant</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-8 sm:p-12 text-center shadow-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Grow Better Plants?
          </h2>
          <p className="text-emerald-50 mb-8 text-lg">
            Explore our full range of grow bags and find the perfect fit for your
            gardening or farming needs.
          </p>
          <a
            href="/products"
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-white text-emerald-600 font-semibold hover:bg-emerald-50 transition-colors shadow-lg"
          >
            View Our Products
          </a>
        </div>
      </section>
    </div>
  );
}
