import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const features = [
  'Konsultasi style gratis',
  'Manual curated by expert',
  'Unlimited revisi',
  'Fast response 24/7',
  'Setup langsung ke akun',
  'Garansi kepuasan 100%',
];

export function PricingSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-gray-100 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Harga Super Terjangkau</h2>
          <p className="text-gray-600">Styling premium tanpa bikin dompet nangis</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto"
        >
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg shadow-black/5 border-2 border-black relative overflow-hidden">
            {/* Decorative element */}
            <motion.div
              className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-gray-200 to-transparent rounded-full -mr-20 -mt-20"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <div className="relative z-10">
              {/* Badge */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="inline-block mb-6"
              >
                <span className="px-4 py-2 bg-black text-white rounded-full">
                  🔥 Most Popular
                </span>
              </motion.div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-gray-500 line-through">Rp 25.000</span>
                  <span className="px-2 py-1 bg-red-100 text-red-600 rounded text-sm">
                    -60%
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl md:text-6xl">Rp 10k</span>
                  <span className="text-gray-600">/styling</span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-black text-white py-4 rounded-xl hover:bg-gray-800 transition-colors duration-300 shadow-lg shadow-black/20"
                onClick={() => {
                  document.getElementById('order-form')?.scrollIntoView({
                    behavior: 'smooth',
                  });
                }}
              >
                Order Sekarang
              </motion.button>

              <p className="text-center text-gray-500 mt-4">
                💯 Sudah 500+ avatar ter-styling
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
