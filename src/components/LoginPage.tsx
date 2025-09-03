import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { toast } from "sonner@2.0.3";

interface LoginPageProps {
  onLogin: (userData: { username: string; email: string; fullName: string }) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  // Mock user database
  const mockUsers = [
    { username: 'admin', password: 'admin123', email: 'admin@koperasi.com', fullName: 'Administrator' },
    { username: 'kolektor1', password: 'pass123', email: 'kolektor1@koperasi.com', fullName: 'Ahmad Pratama' },
    { username: 'kolektor2', password: 'pass123', email: 'kolektor2@koperasi.com', fullName: 'Siti Rahayu' },
    { username: 'manager', password: 'manager123', email: 'manager@koperasi.com', fullName: 'Budi Santoso' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate authentication delay
    setTimeout(() => {
      const user = mockUsers.find(u => 
        (u.username === formData.username || u.email === formData.username) && 
        u.password === formData.password
      );

      if (user) {
        toast.success(`Selamat datang, ${user.fullName}!`);
        onLogin({
          username: user.username,
          email: user.email,
          fullName: user.fullName
        });
      } else {
        toast.error('Username/Email atau password salah');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Login Sistem</CardTitle>
          <CardDescription>
            Masuk ke Sistem Pengajuan Pinjaman Koperasi
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username atau Email</Label>
              <Input
                id="username"
                type="text"
                placeholder="Masukkan username atau email"
                value={formData.username}
                onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Masukkan password"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                required
              />
            </div>
            <Button 
              type="submit" 
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Memproses...' : 'Login'}
            </Button>
          </form>
          
          <div className="mt-6 text-sm text-gray-600">
            <p className="font-medium mb-2">Demo Accounts:</p>
            <div className="space-y-1">
              <p>Admin: admin / admin123</p>
              <p>Kolektor: kolektor1 / pass123</p>
              <p>Manager: manager / manager123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}