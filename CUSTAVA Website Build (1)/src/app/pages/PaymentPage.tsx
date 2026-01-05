import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useOrders } from '../context/OrderContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { QrCode, CreditCard, Wallet, CheckCircle2, Package, Sparkles, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

export function PaymentPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { getOrderById, updateOrder } = useOrders();
  const [order, setOrder] = useState(getOrderById(orderId || ''));
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'ewallet'>('qris');
  const [isProcessing, setIsProcessing] = useState(false);
  const [countdown, setCountdown] = useState(900); // 15 minutes

  useEffect(() => {
    if (!order) {
      navigate('/dashboard');
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [order, navigate]);

  if (!order) {
    return null;
  }

  const totalPayment = order.category === 'terima-beres' 
    ? order.serviceFee + (order.itemBudget || 0)
    : order.serviceFee;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    await updateOrder(order.id, {
      paymentStatus: 'paid',
      status: 'in-progress'
    });

    toast.success('Pembayaran berhasil!');
    
    // Redirect to WhatsApp for Terima Beres
    if (order.category === 'terima-beres') {
      const whatsappMessage = encodeURIComponent(
        `Halo, saya sudah melakukan pembayaran untuk Order #${order.id} (Terima Beres). ` +
        `Berikut detail untuk login akun Roblox saya:\n\n` +
        `Username: ${order.robloxUsername}\n` +
        `Order ID: ${order.id}`
      );
      window.open(`https://wa.me/6281234567890?text=${whatsappMessage}`, '_blank');
    }
    
    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl mb-2">Pembayaran</h1>
            <p className="text-gray-600">
              Selesaikan pembayaran untuk melanjutkan pesanan Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="md:col-span-2 space-y-6">
              <Card className="border-gray-200 shadow-lg shadow-black/5">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Waktu Tersisa</span>
                    <Badge variant={countdown < 300 ? 'destructive' : 'default'} className="text-lg px-4">
                      {formatTime(countdown)}
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Selesaikan pembayaran sebelum waktu habis
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-gray-200 shadow-lg shadow-black/5">
                <CardHeader>
                  <CardTitle>Pilih Metode Pembayaran</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <button
                    onClick={() => setPaymentMethod('qris')}
                    className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                      paymentMethod === 'qris'
                        ? 'border-black bg-gray-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <QrCode className="w-6 h-6" />
                    <div className="text-left flex-1">
                      <p className="font-semibold">QRIS</p>
                      <p className="text-sm text-gray-600">Scan QR Code dengan aplikasi pembayaran</p>
                    </div>
                    {paymentMethod === 'qris' && (
                      <CheckCircle2 className="w-5 h-5 text-black" />
                    )}
                  </button>

                  <button
                    onClick={() => setPaymentMethod('ewallet')}
                    className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                      paymentMethod === 'ewallet'
                        ? 'border-black bg-gray-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Wallet className="w-6 h-6" />
                    <div className="text-left flex-1">
                      <p className="font-semibold">E-Wallet</p>
                      <p className="text-sm text-gray-600">GoPay, OVO, DANA, ShopeePay</p>
                    </div>
                    {paymentMethod === 'ewallet' && (
                      <CheckCircle2 className="w-5 h-5 text-black" />
                    )}
                  </button>
                </CardContent>
              </Card>

              {paymentMethod === 'qris' && (
                <Card className="border-gray-200 shadow-lg shadow-black/5">
                  <CardHeader>
                    <CardTitle>Scan QR Code</CardTitle>
                    <CardDescription>
                      Gunakan aplikasi pembayaran favorit Anda untuk scan
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center">
                    <div className="w-64 h-64 bg-white border-4 border-gray-200 rounded-lg flex items-center justify-center mb-4">
                      <QrCode className="w-48 h-48 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 text-center mb-4">
                      QR Code untuk pembayaran Rp {totalPayment.toLocaleString('id-ID')}
                    </p>
                    <p className="text-xs text-gray-500 text-center">
                      * Ini adalah simulasi. Dalam produksi, QR Code asli akan ditampilkan
                    </p>
                  </CardContent>
                </Card>
              )}

              {paymentMethod === 'ewallet' && (
                <Card className="border-gray-200 shadow-lg shadow-black/5">
                  <CardHeader>
                    <CardTitle>Pilih E-Wallet</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-3">
                    {['GoPay', 'OVO', 'DANA', 'ShopeePay'].map((wallet) => (
                      <Button
                        key={wallet}
                        variant="outline"
                        className="h-16"
                      >
                        <CreditCard className="w-4 h-4 mr-2" />
                        {wallet}
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              )}

              <Button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full bg-black text-white hover:bg-gray-800 py-6 text-lg"
              >
                {isProcessing ? 'Memproses...' : 'Konfirmasi Pembayaran (Demo)'}
              </Button>
            </div>

            <div className="space-y-6">
              <Card className="border-gray-200 shadow-lg shadow-black/5 sticky top-24">
                <CardHeader>
                  <CardTitle>Ringkasan Pesanan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {order.category === 'design' ? (
                          <>
                            <Package className="w-3 h-3 mr-1" />
                            Desain Referensi
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3 h-3 mr-1" />
                            Terima Beres
                          </>
                        )}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{order.theme}</h3>
                    <p className="text-sm text-gray-600">{order.dominantColor}</p>
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Biaya Jasa</span>
                      <span className="font-semibold">Rp {order.serviceFee.toLocaleString('id-ID')}</span>
                    </div>
                    
                    {order.category === 'terima-beres' && order.itemBudget && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Budget Item (Deposit)</span>
                        <span className="font-semibold">Rp {order.itemBudget.toLocaleString('id-ID')}</span>
                      </div>
                    )}

                    {order.category === 'design' && order.budgetConstraint && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Budget Constraint</span>
                        <span className="font-semibold">{order.budgetConstraint} Robux</span>
                      </div>
                    )}
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total Pembayaran</span>
                    <span className="text-2xl font-semibold">
                      Rp {totalPayment.toLocaleString('id-ID')}
                    </span>
                  </div>

                  {order.category === 'terima-beres' && (
                    <div className="bg-blue-50 p-3 rounded-lg text-xs text-blue-800">
                      <p className="font-semibold mb-1">Catatan:</p>
                      <p>
                        Setelah pembayaran, Anda akan diarahkan ke WhatsApp untuk memberikan 
                        detail login akun Roblox sementara.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
