import { motion } from 'motion/react';
import { Sparkles, CircleCheck, Palette, Zap } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'Slider Budget',
    description: 'Tentuin budget sesuai kantong, tetap dapet hasil maksimal',
    color: '#9CA3AF',
  },
  {
    icon: CircleCheck,
    title: 'Terima Beres',
    description: 'Tinggal kasih akses, kita yang urus semuanya sampai selesai',
    color: '#6B7280',
  },
  {
    icon: Palette,
    title: 'Manual Curated',
    description: 'Bukan bot! Setiap styling dipilih manual sama expert stylist',
    color: '#9CA3AF',
  },
  {
    icon: Zap,
    title: 'W Rizz Guaranteed',
    description: 'Dijamin avatar kamu bakal jadi pusat perhatian di lobby',
    color: '#6B7280',
  },
];

export function FeaturesSection() {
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
          <h2 className="mb-4">Kenapa Pilih CUSTAVA?</h2>
          <p className="text-gray-600">Service terbaik untuk avatar Roblox kamu</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl p-6 shadow-lg shadow-black/5 border border-gray-200 hover:border-gray-300 transition-all duration-300"
              >
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: feature.color }} />
                </motion.div>
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}