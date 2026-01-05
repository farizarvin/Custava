import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';

const orderSchema = z.object({
  username: z.string().min(3, 'Username minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  robloxUsername: z.string().min(3, 'Username Roblox minimal 3 karakter'),
  stylePreference: z.string().min(10, 'Deskripsikan style yang kamu mau minimal 10 karakter'),
  whatsapp: z.string().min(10, 'Nomor WhatsApp tidak valid'),
});

type OrderFormData = z.infer<typeof orderSchema>;

export function OrderForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [budget, setBudget] = useState(10000);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
  });

  const onSubmit = (data: OrderFormData) => {
    console.log('Order data:', { ...data, budget });
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 3000);
  };

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section id="order-form" className="py-20 px-4 bg-white">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4">Mulai Transformasi Avatar Kamu</h2>
          <p className="text-gray-600">
            Isi form di bawah dan tim kami akan segera menghubungi kamu
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-gray-100 to-white rounded-2xl p-8 shadow-lg shadow-black/5 border border-gray-200"
        >
          {isSubmitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">✓</span>
              </div>
              <h3 className="mb-2">Order Berhasil Dikirim!</h3>
              <p className="text-gray-600">
                Tim kami akan menghubungi kamu via WhatsApp dalam 1x24 jam
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Username */}
              <div>
                <label htmlFor="username" className="block mb-2">
                  Nama Kamu
                </label>
                <input
                  {...register('username')}
                  id="username"
                  type="text"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/20 transition-all"
                  placeholder="Masukkan nama kamu"
                />
                {errors.username && (
                  <p className="text-red-600 mt-1">{errors.username.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block mb-2">
                  Email
                </label>
                <input
                  {...register('email')}
                  id="email"
                  type="email"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/20 transition-all"
                  placeholder="email@example.com"
                />
                {errors.email && (
                  <p className="text-red-600 mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Roblox Username */}
              <div>
                <label htmlFor="robloxUsername" className="block mb-2">
                  Username Roblox
                </label>
                <input
                  {...register('robloxUsername')}
                  id="robloxUsername"
                  type="text"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/20 transition-all"
                  placeholder="RobloxUsername123"
                />
                {errors.robloxUsername && (
                  <p className="text-red-600 mt-1">{errors.robloxUsername.message}</p>
                )}
              </div>

              {/* WhatsApp */}
              <div>
                <label htmlFor="whatsapp" className="block mb-2">
                  Nomor WhatsApp
                </label>
                <input
                  {...register('whatsapp')}
                  id="whatsapp"
                  type="tel"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/20 transition-all"
                  placeholder="08123456789"
                />
                {errors.whatsapp && (
                  <p className="text-red-600 mt-1">{errors.whatsapp.message}</p>
                )}
              </div>

              {/* Budget Slider */}
              <div>
                <label htmlFor="budget" className="block mb-2">
                  Budget: {formatRupiah(budget)}
                </label>
                <input
                  type="range"
                  id="budget"
                  min="10000"
                  max="100000"
                  step="5000"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                />
                <div className="flex justify-between text-gray-500 mt-1">
                  <span>Rp 10k</span>
                  <span>Rp 100k</span>
                </div>
              </div>

              {/* Style Preference */}
              <div>
                <label htmlFor="stylePreference" className="block mb-2">
                  Style Preference
                </label>
                <textarea
                  {...register('stylePreference')}
                  id="stylePreference"
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/20 transition-all resize-none"
                  placeholder="Ceritain style yang kamu mau... Cyberpunk? Streetwear? Aesthetic? Atau punya referensi tertentu?"
                />
                {errors.stylePreference && (
                  <p className="text-red-600 mt-1">{errors.stylePreference.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-black text-white py-4 rounded-xl hover:bg-gray-800 transition-colors duration-300 shadow-lg shadow-black/20"
              >
                Submit Order
              </motion.button>

              <p className="text-center text-gray-500">
                🔒 Data kamu aman dan tidak akan dibagikan
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}