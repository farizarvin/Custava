import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { OrderCategory, Gender } from '../types';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Slider } from '../components/ui/slider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Package, Sparkles, Upload, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

const orderSchema = z.object({
  robloxUsername: z.string().min(3, 'Username Roblox minimal 3 karakter'),
  category: z.enum(['design', 'terima-beres']),
  theme: z.string().min(3, 'Tema minimal 3 karakter'),
  dominantColor: z.string().min(3, 'Warna dominan minimal 3 karakter'),
  gender: z.enum(['male', 'female']),
  additionalNotes: z.string().optional(),
  budgetConstraint: z.number().min(50).max(10000).optional(),
  itemBudget: z.number().min(10000).max(1000000).optional(),
}).refine((data) => {
  if (data.category === 'design' && !data.budgetConstraint) {
    return false;
  }
  if (data.category === 'terima-beres' && !data.itemBudget) {
    return false;
  }
  return true;
}, {
  message: 'Budget harus diisi sesuai kategori yang dipilih'
});

type OrderFormData = z.infer<typeof orderSchema>;

export function OrderPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addOrder } = useOrders();
  const [category, setCategory] = useState<OrderCategory>('design');
  const [budgetValue, setBudgetValue] = useState([300]);
  const [itemBudgetValue, setItemBudgetValue] = useState([55000]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      category: 'design',
      gender: 'male',
      budgetConstraint: 300,
      itemBudget: 55000
    }
  });

  const onSubmit = async (data: OrderFormData) => {
    if (!user) {
      toast.error('Silakan login terlebih dahulu');
      navigate('/login');
      return;
    }

    setIsSubmitting(true);

    try {
      const serviceFee = 10000;
      const totalPayment = data.category === 'terima-beres' 
        ? serviceFee + (data.itemBudget || 0)
        : serviceFee;

      const order = await addOrder({
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        robloxUsername: data.robloxUsername,
        category: data.category,
        theme: data.theme,
        dominantColor: data.dominantColor,
        gender: data.gender,
        additionalNotes: data.additionalNotes,
        budgetConstraint: data.budgetConstraint,
        itemBudget: data.itemBudget,
        totalPayment: data.category === 'terima-beres' ? totalPayment : undefined,
        serviceFee,
        paymentStatus: 'unpaid',
        status: 'payment-pending'
      });

      toast.success('Pesanan berhasil dibuat!');
      
      // Redirect to payment (in real app, this would go to payment gateway)
      setTimeout(() => {
        navigate(`/payment/${order.id}`);
      }, 1000);
    } catch (error) {
      toast.error('Gagal membuat pesanan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCategoryChange = (value: string) => {
    const newCategory = value as OrderCategory;
    setCategory(newCategory);
    setValue('category', newCategory);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl mb-4">Buat Pesanan Baru</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Pilih kategori layanan dan isi detail pesanan Anda. Tim kami akan segera mengerjakan request Anda!
            </p>
          </div>

          <Tabs value={category} onValueChange={handleCategoryChange} className="mb-8">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="design" className="flex items-center gap-2">
                <Package className="w-4 h-4" />
                Desain Referensi
              </TabsTrigger>
              <TabsTrigger value="terima-beres" className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Terima Beres
              </TabsTrigger>
            </TabsList>

            <TabsContent value="design" className="mt-6">
              <Card className="border-gray-200 shadow-lg shadow-black/5">
                <CardHeader>
                  <CardTitle>Jasa Desain Referensi</CardTitle>
                  <CardDescription>
                    Kami akan mencarikan kombinasi item avatar yang sesuai dengan budget Anda. Anda akan menerima daftar item dan link untuk dibeli sendiri.
                  </CardDescription>
                </CardHeader>
              </Card>
            </TabsContent>

            <TabsContent value="terima-beres" className="mt-6">
              <Card className="border-gray-200 shadow-lg shadow-black/5">
                <CardHeader>
                  <CardTitle>Jasa Terima Beres (Joki Pasang)</CardTitle>
                  <CardDescription>
                    Kami akan membelikan Robux dan memasang avatar untuk Anda. Cukup transfer budget dan serahkan sementara akun Roblox Anda.
                  </CardDescription>
                </CardHeader>
              </Card>
            </TabsContent>
          </Tabs>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <Card className="border-gray-200 shadow-lg shadow-black/5">
              <CardHeader>
                <CardTitle>Informasi Akun</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="robloxUsername">Username Roblox</Label>
                  <Input
                    id="robloxUsername"
                    {...register('robloxUsername')}
                    placeholder="Masukkan username Roblox Anda"
                    className="mt-2"
                  />
                  {errors.robloxUsername && (
                    <p className="text-sm text-red-600 mt-1">{errors.robloxUsername.message}</p>
                  )}
                </div>

                <div>
                  <Label>Gender Avatar</Label>
                  <RadioGroup
                    defaultValue="male"
                    onValueChange={(value) => setValue('gender', value as Gender)}
                    className="flex gap-4 mt-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male" className="cursor-pointer">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female" className="cursor-pointer">Female</Label>
                    </div>
                  </RadioGroup>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-lg shadow-black/5">
              <CardHeader>
                <CardTitle>Detail Desain</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="theme">Tema Avatar</Label>
                  <Input
                    id="theme"
                    {...register('theme')}
                    placeholder="Contoh: Cyberpunk, Anak Sekolah Korea, Tentara Masa Depan"
                    className="mt-2"
                  />
                  {errors.theme && (
                    <p className="text-sm text-red-600 mt-1">{errors.theme.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="dominantColor">Warna Dominan</Label>
                  <Input
                    id="dominantColor"
                    {...register('dominantColor')}
                    placeholder="Contoh: Hitam & Merah, Putih & Biru"
                    className="mt-2"
                  />
                  {errors.dominantColor && (
                    <p className="text-sm text-red-600 mt-1">{errors.dominantColor.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="additionalNotes">Catatan Tambahan (Opsional)</Label>
                  <Textarea
                    id="additionalNotes"
                    {...register('additionalNotes')}
                    placeholder="Tambahkan detail spesifik atau referensi yang ingin Anda sampaikan"
                    className="mt-2"
                    rows={4}
                  />
                </div>

                <div>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Gambar Referensi (Opsional)
                  </Button>
                  <p className="text-sm text-gray-500 mt-2">
                    Foto karakter anime, film, atau style yang Anda inginkan
                  </p>
                </div>
              </CardContent>
            </Card>

            {category === 'design' && (
              <Card className="border-gray-200 shadow-lg shadow-black/5">
                <CardHeader>
                  <CardTitle>Budget Constraint</CardTitle>
                  <CardDescription>
                    Tentukan batas maksimal Robux yang Anda miliki atau ingin habiskan
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <Label>Maksimal Budget</Label>
                      <span className="font-semibold">{budgetValue[0]} Robux</span>
                    </div>
                    <Slider
                      value={budgetValue}
                      onValueChange={(value) => {
                        setBudgetValue(value);
                        setValue('budgetConstraint', value[0]);
                      }}
                      min={50}
                      max={2000}
                      step={10}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>50 Robux</span>
                      <span>2000 Robux</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    Kami akan mencarikan item yang total harganya tidak melebihi budget ini
                  </p>
                </CardContent>
              </Card>
            )}

            {category === 'terima-beres' && (
              <Card className="border-gray-200 shadow-lg shadow-black/5">
                <CardHeader>
                  <CardTitle>Budget Item (Deposit)</CardTitle>
                  <CardDescription>
                    Tentukan nominal Rupiah yang akan kami konversi menjadi Robux
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <Label>Budget untuk Item</Label>
                      <span className="font-semibold">Rp {itemBudgetValue[0].toLocaleString('id-ID')}</span>
                    </div>
                    <Slider
                      value={itemBudgetValue}
                      onValueChange={(value) => {
                        setItemBudgetValue(value);
                        setValue('itemBudget', value[0]);
                      }}
                      min={10000}
                      max={200000}
                      step={5000}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>Rp 10.000</span>
                      <span>Rp 200.000</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Biaya Jasa:</span>
                      <span className="font-semibold">Rp 10.000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Budget Item (Deposit):</span>
                      <span className="font-semibold">Rp {itemBudgetValue[0].toLocaleString('id-ID')}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2 mt-2">
                      <div className="flex justify-between">
                        <span className="font-semibold">Total Pembayaran:</span>
                        <span className="font-semibold text-lg">Rp {(10000 + itemBudgetValue[0]).toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    Dana akan digunakan untuk top-up Robux dan pembelian item avatar
                  </p>
                </CardContent>
              </Card>
            )}

            <Card className="border-gray-200 shadow-lg shadow-black/5 bg-gradient-to-br from-gray-50 to-white">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg">Biaya Jasa:</span>
                    <span className="text-2xl font-semibold">Rp 10.000</span>
                  </div>
                  {category === 'terima-beres' && (
                    <>
                      <div className="flex items-center justify-between text-gray-600">
                        <span>Budget Item:</span>
                        <span className="font-semibold">Rp {itemBudgetValue[0].toLocaleString('id-ID')}</span>
                      </div>
                      <div className="border-t border-gray-200 pt-4">
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold">Total Bayar:</span>
                          <span className="text-3xl font-semibold">Rp {(10000 + itemBudgetValue[0]).toLocaleString('id-ID')}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            <Button
              type="submit"
              className="w-full bg-black text-white hover:bg-gray-800 py-6 text-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Memproses...' : 'Lanjut ke Pembayaran'}
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
