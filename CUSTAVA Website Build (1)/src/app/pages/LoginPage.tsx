import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { LogIn, Mail } from 'lucide-react';
import { toast } from 'sonner';

const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter')
});

const registerSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Password tidak cocok',
  path: ['confirmPassword']
});

type LoginFormData = z.infer<typeof loginSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const { login, loginWithGoogle, register: registerUser } = useAuth();
  const [isLogin, setIsLogin] = useState(true);

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  });

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema)
  });

  const onLogin = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password);
      toast.success('Login berhasil!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Login gagal. Silakan coba lagi.');
    }
  };

  const onRegister = async (data: RegisterFormData) => {
    try {
      await registerUser(data.name, data.email, data.password);
      toast.success('Registrasi berhasil!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Registrasi gagal. Silakan coba lagi.');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      toast.success('Login dengan Google berhasil!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Login dengan Google gagal.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl mb-2">
            {isLogin ? 'Masuk' : 'Daftar'}
          </h1>
          <p className="text-gray-600">
            {isLogin 
              ? 'Masuk untuk melanjutkan ke dashboard Anda' 
              : 'Buat akun baru untuk mulai memesan'}
          </p>
        </div>

        <Card className="border-gray-200 shadow-lg shadow-black/5">
          <CardHeader>
            <CardTitle>{isLogin ? 'Login' : 'Registrasi'}</CardTitle>
            <CardDescription>
              {isLogin 
                ? 'Masukkan email dan password Anda' 
                : 'Isi data diri untuk membuat akun'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLogin ? (
              <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    {...loginForm.register('email')}
                    placeholder="nama@email.com"
                    className="mt-2"
                  />
                  {loginForm.formState.errors.email && (
                    <p className="text-sm text-red-600 mt-1">
                      {loginForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    {...loginForm.register('password')}
                    placeholder="••••••••"
                    className="mt-2"
                  />
                  {loginForm.formState.errors.password && (
                    <p className="text-sm text-red-600 mt-1">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-black text-white hover:bg-gray-800"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Masuk
                </Button>
              </form>
            ) : (
              <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    {...registerForm.register('name')}
                    placeholder="John Doe"
                    className="mt-2"
                  />
                  {registerForm.formState.errors.name && (
                    <p className="text-sm text-red-600 mt-1">
                      {registerForm.formState.errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="reg-email">Email</Label>
                  <Input
                    id="reg-email"
                    type="email"
                    {...registerForm.register('email')}
                    placeholder="nama@email.com"
                    className="mt-2"
                  />
                  {registerForm.formState.errors.email && (
                    <p className="text-sm text-red-600 mt-1">
                      {registerForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="reg-password">Password</Label>
                  <Input
                    id="reg-password"
                    type="password"
                    {...registerForm.register('password')}
                    placeholder="••••••••"
                    className="mt-2"
                  />
                  {registerForm.formState.errors.password && (
                    <p className="text-sm text-red-600 mt-1">
                      {registerForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="confirm-password">Konfirmasi Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    {...registerForm.register('confirmPassword')}
                    placeholder="••••••••"
                    className="mt-2"
                  />
                  {registerForm.formState.errors.confirmPassword && (
                    <p className="text-sm text-red-600 mt-1">
                      {registerForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-black text-white hover:bg-gray-800"
                >
                  Daftar
                </Button>
              </form>
            )}

            <div className="my-6">
              <Separator />
              <div className="relative flex justify-center text-xs uppercase mt-4">
                <span className="bg-white px-2 text-gray-500">Atau lanjutkan dengan</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleGoogleLogin}
            >
              <Mail className="w-4 h-4 mr-2" />
              Google
            </Button>

            <div className="mt-6 text-center text-sm">
              {isLogin ? (
                <p className="text-gray-600">
                  Belum punya akun?{' '}
                  <button
                    type="button"
                    onClick={() => setIsLogin(false)}
                    className="text-black font-semibold hover:underline"
                  >
                    Daftar di sini
                  </button>
                </p>
              ) : (
                <p className="text-gray-600">
                  Sudah punya akun?{' '}
                  <button
                    type="button"
                    onClick={() => setIsLogin(true)}
                    className="text-black font-semibold hover:underline"
                  >
                    Masuk di sini
                  </button>
                </p>
              )}
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-blue-800">
              <p className="font-semibold mb-1">Demo Mode:</p>
              <p>Login dengan email apapun untuk mencoba. Gunakan email yang mengandung "admin" untuk akses admin dashboard.</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
