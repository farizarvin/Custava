import { motion } from 'motion/react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const showcaseData = [
  {
    id: 1,
    before: 'Default Roblox noob look',
    after: 'Sleek cyberpunk aesthetic',
  },
  {
    id: 2,
    before: 'Basic starter outfit',
    after: 'Premium streetwear drip',
  },
  {
    id: 3,
    before: 'Plain avatar style',
    after: 'Elite VIP presence',
  },
];

export function BeforeAfterShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Transformasi Glow-Up Avatar Kamu</h2>
          <p className="text-gray-600">Dari basic jadi W Rizz dalam sekejap</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {showcaseData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onHoverStart={() => setActiveIndex(index)}
              className="relative group cursor-pointer"
            >
              <div className="bg-gradient-to-br from-gray-100 to-white rounded-2xl p-8 shadow-lg shadow-black/5 border border-gray-200 overflow-hidden">
                {/* Glow effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-gray-200 to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  initial={false}
                />

                {/* Before State */}
                <div className="mb-6">
                  <div className="bg-gray-200 rounded-xl h-48 flex items-center justify-center mb-3 relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gray-300"
                      animate={{
                        opacity: activeIndex === index ? [0.3, 0.5, 0.3] : 0.3,
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    <span className="relative z-10 text-gray-500">BEFORE</span>
                  </div>
                  <p className="text-gray-600 text-center">{item.before}</p>
                </div>

                {/* Arrow */}
                <div className="flex justify-center mb-6">
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="text-gray-400"
                  >
                    ↓
                  </motion.div>
                </div>

                {/* After State with Glow */}
                <div>
                  <div className="bg-black rounded-xl h-48 flex items-center justify-center mb-3 relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-900"
                      animate={{
                        opacity: activeIndex === index ? [0.5, 0.8, 0.5] : 0.5,
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    {activeIndex === index && (
                      <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.3, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                        }}
                        style={{
                          background:
                            'radial-gradient(circle, rgba(156,163,175,0.4) 0%, transparent 70%)',
                        }}
                      />
                    )}
                    <span className="relative z-10 text-white">AFTER</span>
                  </div>
                  <p className="text-center">{item.after}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
