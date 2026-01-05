import { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { Order, OrderStatus } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Package, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  Star,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: any }> = {
  'pending': { label: 'Menunggu', color: 'bg-gray-100 text-gray-800', icon: Clock },
  'payment-pending': { label: 'Menunggu Pembayaran', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
  'in-progress': { label: 'Sedang Dikerjakan', color: 'bg-blue-100 text-blue-800', icon: Package },
  'preview-ready': { label: 'Preview Siap', color: 'bg-purple-100 text-purple-800', icon: Eye },
  'completed': { label: 'Selesai', color: 'bg-green-100 text-green-800', icon: CheckCircle2 },
  'cancelled': { label: 'Dibatalkan', color: 'bg-red-100 text-red-800', icon: XCircle }
};

export function DashboardPage() {
  const { user } = useAuth();
  const { getUserOrders, getAllOrders, updateOrder } = useOrders();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const orders = user?.role === 'admin' ? getAllOrders() : getUserOrders(user?.id || '');
  const activeOrders = orders.filter(o => !['completed', 'cancelled'].includes(o.status));
  const completedOrders = orders.filter(o => o.status === 'completed');

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  const handleCompleteOrder = async (orderId: string) => {
    await updateOrder(orderId, { 
      status: 'completed',
      completedAt: new Date().toISOString()
    });
    setIsDetailOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h1 className="text-4xl mb-2">
              {user?.role === 'admin' ? 'Admin Dashboard' : 'My Orders'}
            </h1>
            <p className="text-gray-600">
              {user?.role === 'admin' 
                ? 'Kelola semua pesanan dari pelanggan' 
                : 'Pantau status pesanan Anda'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-gray-200 shadow-lg shadow-black/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Total Pesanan</CardTitle>
                <Package className="h-4 w-4 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{orders.length}</div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-lg shadow-black/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Sedang Berjalan</CardTitle>
                <Clock className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{activeOrders.length}</div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-lg shadow-black/5">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Selesai</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{completedOrders.length}</div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="active" className="space-y-6">
            <TabsList>
              <TabsTrigger value="active">Pesanan Aktif ({activeOrders.length})</TabsTrigger>
              <TabsTrigger value="completed">Selesai ({completedOrders.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4">
              {activeOrders.length === 0 ? (
                <Card className="border-gray-200">
                  <CardContent className="py-12 text-center text-gray-500">
                    Tidak ada pesanan aktif
                  </CardContent>
                </Card>
              ) : (
                activeOrders.map((order) => (
                  <OrderCard 
                    key={order.id} 
                    order={order} 
                    onViewDetails={handleViewDetails}
                  />
                ))
              )}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {completedOrders.length === 0 ? (
                <Card className="border-gray-200">
                  <CardContent className="py-12 text-center text-gray-500">
                    Belum ada pesanan yang selesai
                  </CardContent>
                </Card>
              ) : (
                completedOrders.map((order) => (
                  <OrderCard 
                    key={order.id} 
                    order={order} 
                    onViewDetails={handleViewDetails}
                  />
                ))
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  Order #{selectedOrder.id}
                  <Badge className={statusConfig[selectedOrder.status].color}>
                    {statusConfig[selectedOrder.status].label}
                  </Badge>
                </DialogTitle>
                <DialogDescription>
                  Dibuat pada {new Date(selectedOrder.createdAt).toLocaleDateString('id-ID', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Informasi Pesanan</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Kategori:</span>
                      <Badge variant="outline">
                        {selectedOrder.category === 'design' ? (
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
                    <div className="flex justify-between">
                      <span className="text-gray-600">Username Roblox:</span>
                      <span className="font-semibold">{selectedOrder.robloxUsername}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tema:</span>
                      <span className="font-semibold">{selectedOrder.theme}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Warna:</span>
                      <span className="font-semibold">{selectedOrder.dominantColor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Gender:</span>
                      <span className="font-semibold capitalize">{selectedOrder.gender}</span>
                    </div>
                    {selectedOrder.budgetConstraint && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Budget Constraint:</span>
                        <span className="font-semibold">{selectedOrder.budgetConstraint} Robux</span>
                      </div>
                    )}
                  </div>
                </div>

                {selectedOrder.previewImage && (
                  <div>
                    <h3 className="font-semibold mb-2">Preview Avatar</h3>
                    <img 
                      src={selectedOrder.previewImage} 
                      alt="Avatar Preview" 
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>
                )}

                {selectedOrder.items && selectedOrder.items.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Daftar Item</h3>
                    <div className="space-y-2">
                      {selectedOrder.items.map((item, index) => (
                        <div 
                          key={index}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <div>
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-sm text-gray-600">{item.price} Robux</p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.open(item.link, '_blank')}
                          >
                            <ExternalLink className="w-4 h-4 mr-1" />
                            Beli
                          </Button>
                        </div>
                      ))}
                      <div className="border-t border-gray-200 pt-3 mt-3">
                        <div className="flex justify-between font-semibold">
                          <span>Total Harga Item:</span>
                          <span>{selectedOrder.totalItemPrice} Robux</span>
                        </div>
                        {selectedOrder.remainingRobux !== undefined && (
                          <div className="flex justify-between text-sm text-gray-600 mt-1">
                            <span>Sisa Robux:</span>
                            <span>{selectedOrder.remainingRobux} Robux</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {selectedOrder.rating && (
                  <div>
                    <h3 className="font-semibold mb-2">Rating & Review</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-1 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-5 h-5 ${i < selectedOrder.rating! ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-700">{selectedOrder.review}</p>
                    </div>
                  </div>
                )}

                {selectedOrder.status === 'preview-ready' && (
                  <Button 
                    onClick={() => handleCompleteOrder(selectedOrder.id)}
                    className="w-full bg-black text-white hover:bg-gray-800"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Selesaikan Pesanan
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function OrderCard({ order, onViewDetails }: { order: Order; onViewDetails: (order: Order) => void }) {
  const { label, color, icon: Icon } = statusConfig[order.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-gray-200 shadow-lg shadow-black/5 hover:shadow-xl transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-lg">Order #{order.id}</h3>
                <Badge className={color}>
                  <Icon className="w-3 h-3 mr-1" />
                  {label}
                </Badge>
              </div>
              <p className="text-sm text-gray-600">
                {new Date(order.createdAt).toLocaleDateString('id-ID', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
            <Badge variant="outline">
              {order.category === 'design' ? (
                <>
                  <Package className="w-3 h-3 mr-1" />
                  Desain
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3 mr-1" />
                  Terima Beres
                </>
              )}
            </Badge>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Tema:</span>
              <span className="font-semibold">{order.theme}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Warna:</span>
              <span className="font-semibold">{order.dominantColor}</span>
            </div>
            {order.budgetConstraint && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Budget:</span>
                <span className="font-semibold">{order.budgetConstraint} Robux</span>
              </div>
            )}
          </div>

          <Button 
            onClick={() => onViewDetails(order)}
            variant="outline"
            className="w-full"
          >
            <Eye className="w-4 h-4 mr-2" />
            Lihat Detail
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
