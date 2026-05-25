import Link from 'next/link';
import { WHATSAPP_NUMBER } from '@/app/lib/constants';

export default function ContactPage() {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent mb-4">
          Get in Touch
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Have questions? We're here to help!
        </p>
      </section>

      {/* Contact Options */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* WhatsApp Card */}
          <div className="rounded-xl border border-emerald-100 dark:border-emerald-900/30 p-8 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-900 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-green-600"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.869 1.171c-1.493.807-2.786 1.962-3.756 3.355C2.4 10.494 2 12.31 2 12.996c0 1.686.325 3.33.94 4.881C3.555 18.428 4.565 19.8 5.76 20.847c1.196 1.047 2.597 1.957 4.15 2.638 1.554.682 3.237 1.023 4.986 1.023 4.412 0 8.387-1.077 11.177-3.21 2.79-2.132 4.623-5.062 5.228-8.02.605-2.958.437-5.708-.358-8.05-.795-2.343-2.236-4.393-4.222-5.944-1.987-1.551-4.405-2.627-7.051-3.09a11.873 11.873 0 00-3.87-.277c-3.195.288-6.118 1.493-8.388 3.583" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-3">
              WhatsApp
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Chat with us directly on WhatsApp for quick inquiries and product
              information.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi!%20I%20would%20like%20to%20know%20more%20about%20your%20grow%20bags.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold hover:from-green-700 hover:to-emerald-700 transition-all shadow-md hover:shadow-lg"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.869 1.171c-1.493.807-2.786 1.962-3.756 3.355C2.4 10.494 2 12.31 2 12.996c0 1.686.325 3.33.94 4.881C3.555 18.428 4.565 19.8 5.76 20.847c1.196 1.047 2.597 1.957 4.15 2.638 1.554.682 3.237 1.023 4.986 1.023 4.412 0 8.387-1.077 11.177-3.21 2.79-2.132 4.623-5.062 5.228-8.02.605-2.958.437-5.708-.358-8.05-.795-2.343-2.236-4.393-4.222-5.944-1.987-1.551-4.405-2.627-7.051-3.09a11.873 11.873 0 00-3.87-.277c-3.195.288-6.118 1.493-8.388 3.583" />
              </svg>
              Send WhatsApp Message
            </a>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
              Response time: Usually within minutes
            </p>
          </div>

          {/* General Info Card */}
          <div className="rounded-xl border border-blue-100 dark:border-blue-900/30 p-8 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-800 dark:to-slate-900 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-3">
              General Inquiries
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Have a question about our products or services? We're happy to help
              you find the perfect solution for your needs.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
            >
              Browse Products
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
              Learn more about our product range and features
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-3xl font-bold text-black dark:text-white mb-12 text-center bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6 max-w-3xl mx-auto">
          {[
            {
              question: 'What is the difference between geofabric and HDPE bags?',
              answer:
                'Geofabric bags are made from woven fabric (400 GSM) ideal for excellent drainage and long-term durability. HDPE bags are made from plastic and come in different thicknesses, offering flexibility and various capacity options.',
            },
            {
              question: 'How long do the grow bags last?',
              answer:
                'With proper care, geofabric bags can last for 3-5 growing seasons or more. HDPE bags typically last 2-3 seasons depending on thickness and usage conditions.',
            },
            {
              question: 'Can I reuse the grow bags?',
              answer:
                'Yes! Both geofabric and HDPE bags are reusable. We recommend cleaning them before reusing. Simply wash and air dry before the next planting season.',
            },
            {
              question: 'What sizes are available?',
              answer:
                'Geofabric bags come in sizes from 12\u201d to 48\u201d. HDPE bags are available from 5 liters to 100 liters. Check our products page for all available options.',
            },
            {
              question: 'How do I place an order?',
              answer:
                'Simply click the "Buy on WhatsApp" button on any product to contact us. We\'ll help you with pricing, bulk orders, and delivery arrangements.',
            },
          ].map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-emerald-100 dark:border-emerald-900/30 p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-900 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-emerald-600 dark:text-emerald-400 mb-3">
                {faq.question}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
