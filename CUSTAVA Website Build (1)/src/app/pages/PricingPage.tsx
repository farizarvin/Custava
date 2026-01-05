import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Check, Package, Sparkles, Star, Zap } from 'lucide-react';

export function PricingPage() {
  const navigate = useNavigate();

  const designFeatures = [
    'Kurasi manual oleh tim profesional',
    'Preview visual avatar lengkap',
    'Daftar item dengan link langsung',
    'Sesuai budget constraint Anda',
    'Revisi 1x jika tidak puas',
    'Garansi harga akurat',
    'Delivery maksimal 24 jam',
    'Support via WhatsApp'
  ];

  const terimaBeresFeatures = [
    'Semua fitur Desain Referensi',
    'Top-up Robux ke akun Anda',
    'Pembelian & pemasangan item',
    'Laporan sisa Robux transparan',
    'Prioritas pengerjaan',
    'Login aman dengan protokol ketat',
    'Dokumentasi lengkap',
    'After-sales support'
  ];

  const addons = [
    { name: 'Express Service (12 jam)', price: 'Rp 5.000' },
    { name: 'Premium Curation', price: 'Rp 7.500' },
    { name: 'Multiple Style Options (3 pilihan)', price: 'Rp 15.000' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gray-100 text-gray-800 border-gray-200">
              PRICING
            </Badge>
            <h1 className="text-5xl md:text-6xl mb-4">
              Harga Terjangkau,<br />Kualitas Premium
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Pilih paket yang sesuai dengan kebutuhan Anda. Semua paket dijamin berkualitas tinggi!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Design Package */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="border-gray-200 shadow-lg shadow-black/5 hover:shadow-xl transition-shadow h-full">
                <CardHeader className="text-center pb-8">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-2xl mb-2">Desain Referensi</CardTitle>
                  <CardDescription>
                    Perfect untuk yang ingin beli item sendiri
                  </CardDescription>
                  <div className="mt-6">
                    <span className="text-5xl font-semibold">Rp 10.000</span>
                    <span className="text-gray-600">/pesanan</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {designFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => navigate('/order')}
                    className="w-full bg-black text-white hover:bg-gray-800"
                  >
                    Pilih Paket Ini
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Terima Beres Package */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="border-2 border-black shadow-2xl shadow-black/10 relative h-full">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-black text-white px-4 py-1 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    PALING POPULER
                  </Badge>
                </div>
                <CardHeader className="text-center pb-8 pt-8">
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl mb-2">Terima Beres</CardTitle>
                  <CardDescription>
                    Full service dari top-up sampai pasang
                  </CardDescription>
                  <div className="mt-6">
                    <span className="text-5xl font-semibold">Rp 10.000</span>
                    <span className="text-gray-600">/jasa</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">+ Budget Item (mulai Rp 10.000)</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {terimaBeresFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => navigate('/order')}
                    className="w-full bg-black text-white hover:bg-gray-800"
                  >
                    Pilih Paket Ini
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Add-ons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-12"
          >
            <Card className="border-gray-200 shadow-lg shadow-black/5">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-yellow-600" />
                </div>
                <CardTitle>Add-ons & Extras</CardTitle>
                <CardDescription>
                  Tingkatkan pengalaman Anda dengan layanan tambahan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {addons.map((addon, index) => (
                    <div
                      key={index}
                      className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                    >
                      <h4 className="font-semibold mb-2">{addon.name}</h4>
                      <p className="text-2xl font-semibold">{addon.price}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl text-center mb-8">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg">Berapa lama proses pengerjaan?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Maksimal 24 jam untuk paket reguler. Dengan add-on Express Service, hanya 12 jam!
                  </p>
                </CardContent>
              </Card>

              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg">Apakah ada garansi?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Ya! Kami berikan 1x revisi gratis jika hasil tidak sesuai ekspektasi Anda.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg">Bagaimana cara pembayaran?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Kami menerima pembayaran via QRIS dan semua e-wallet (GoPay, OVO, DANA, ShopeePay).
                  </p>
                </CardContent>
              </Card>

              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg">Apakah aman untuk paket Terima Beres?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Sangat aman! Kami gunakan protokol keamanan ketat dan hanya butuh akses sementara.
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center"
          >
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-12 rounded-2xl shadow-2xl shadow-black/20">
              <h2 className="text-3xl md:text-4xl mb-4">
                Siap Upgrade Avatar Anda?
              </h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Ribuan pemain sudah percaya pada kami. Sekarang giliran Anda!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate('/order')}
                  size="lg"
                  className="bg-white text-black hover:bg-gray-100"
                >
                  Mulai Order
                </Button>
                <Button
                  onClick={() => navigate('/portfolio')}
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  Lihat Portfolio
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}