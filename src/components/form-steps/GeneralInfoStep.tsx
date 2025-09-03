import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { VerificationModal } from '../VerificationModal';
import { VerificationResult } from '../VerificationResult';
import { LoanApplicationData } from '../../App';
import { toast } from "sonner@2.0.3";

interface GeneralInfoStepProps {
  data: LoanApplicationData;
  onUpdateData: (data: Partial<LoanApplicationData>) => void;
}

export function GeneralInfoStep({ data, onUpdateData }: GeneralInfoStepProps) {
  const [nikValue, setNikValue] = useState(data.nik || '');
  const [phoneValue, setPhoneValue] = useState(data.phoneNumber || '');
  const [showKtpModal, setShowKtpModal] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [ktpVerified, setKtpVerified] = useState(data.ktpVerified || false);
  const [phoneVerified, setPhoneVerified] = useState(data.phoneVerified || false);
  const [ktpLoading, setKtpLoading] = useState(false);
  const [phoneLoading, setPhoneLoading] = useState(false);

  const handleKtpVerification = () => {
    if (!nikValue.trim()) {
      toast.error('Masukkan NIK terlebih dahulu!');
      return;
    }
    setShowKtpModal(true);
  };

  const handlePhoneVerification = () => {
    if (!phoneValue.trim()) {
      toast.error('Masukkan nomor HP terlebih dahulu!');
      return;
    }
    setShowPhoneModal(true);
  };

  const confirmKtpVerification = () => {
    setShowKtpModal(false);
    setKtpLoading(true);
    setTimeout(() => {
      setKtpLoading(false);
      setKtpVerified(true);
      onUpdateData({ 
        ktpVerified: true,
        customerName: 'JUNI MARDANI', // Auto-fill from verification
        address: 'Dusun Bermi, Lombok Barat' // Auto-fill address too
      });
    }, 3000);
  };

  const confirmPhoneVerification = () => {
    setShowPhoneModal(false);
    setPhoneLoading(true);
    setTimeout(() => {
      setPhoneLoading(false);
      setPhoneVerified(true);
      onUpdateData({ phoneVerified: true });
    }, 2500);
  };

  const handleInputChange = (field: keyof LoanApplicationData, value: string) => {
    onUpdateData({ [field]: value });
    
    // Update local state for NIK and phone
    if (field === 'nik') setNikValue(value);
    if (field === 'phoneNumber') setPhoneValue(value);
  };

  const ktpData = {
    nama: 'JUNI MARDANI',
    tempatLahir: 'SUMBAWA',
    tanggalLahir: '06-06-1993',
    alamat: 'Dusun Bermi, Lombok Barat'
  };

  const phoneData = {
    status: 'Aktif',
    provider: 'Telkomsel',
    whatsapp: 'Terdaftar'
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>No. Rekening</Label>
        <Input 
          placeholder="Cari Nasabah" 
          className="mt-2"
          value={data.accountNumber || ''}
          onChange={(e) => handleInputChange('accountNumber', e.target.value)}
        />
      </div>

      <div>
        <Label>ID Nasabah</Label>
        <Input 
          className="mt-2 bg-gray-50"
          value={data.customerId || ''}
          readOnly
          placeholder="Auto-generated ID"
        />
      </div>

      <div>
        <Label>NIK</Label>
        <div className="flex gap-2 mt-2">
          <Input
            placeholder="Masukkan NIK"
            value={nikValue}
            onChange={(e) => handleInputChange('nik', e.target.value)}
            className="flex-1"
          />
          <Button
            onClick={handleKtpVerification}
            className="bg-blue-600 hover:bg-blue-700 text-xs px-4"
          >
            Verifikasi KTP
          </Button>
        </div>
        
        {ktpLoading && (
          <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
            <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            Memverifikasi data KTP...
          </div>
        )}

        {ktpVerified && (
          <VerificationResult
            title="Data KTP Terverifikasi"
            data={ktpData}
            icon="✅"
          />
        )}
      </div>

      <div>
        <Label>Nama Nasabah</Label>
        <Input 
          className="mt-2"
          value={data.customerName || ''}
          onChange={(e) => handleInputChange('customerName', e.target.value)}
        />
      </div>

      <div>
        <Label>Alamat Nasabah</Label>
        <Textarea 
          placeholder="Alamat lengkap nasabah" 
          rows={3} 
          className="mt-2"
          value={data.address || ''}
          onChange={(e) => handleInputChange('address', e.target.value)}
        />
      </div>

      <div>
        <Label>No. HP</Label>
        <div className="flex gap-2 mt-2">
          <Input
            placeholder="08xxxxxxxxxx"
            value={phoneValue}
            onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
            className="flex-1"
          />
          <Button
            onClick={handlePhoneVerification}
            className="bg-blue-600 hover:bg-blue-700 text-xs px-4"
          >
            Verifikasi HP
          </Button>
        </div>

        {phoneLoading && (
          <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
            <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            Memverifikasi nomor HP...
          </div>
        )}

        {phoneVerified && (
          <VerificationResult
            title="Nomor HP Terverifikasi"
            data={phoneData}
            icon="✅"
          />
        )}
      </div>

      <div>
        <Label>Unit Anggota</Label>
        <Select value={data.unitMember || ''} onValueChange={(value) => handleInputChange('unitMember', value)}>
          <SelectTrigger className="mt-2">
            <SelectValue placeholder="-- Pilih Status --" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="calon_anggota">Calon Anggota</SelectItem>
            <SelectItem value="anggota">Anggota</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Nama Kolektor</Label>
        <Input 
          className="mt-2 bg-gray-50"
          value={data.collector || ''}
          readOnly
          placeholder="Auto-filled from login"
        />
      </div>

      <div>
        <Label>Tanggal</Label>
        <Input 
          type="date" 
          className="mt-2"
          value={data.date || ''}
          onChange={(e) => handleInputChange('date', e.target.value)}
        />
      </div>

      <div>
        <Label>Produk Pinjaman</Label>
        <Select value={data.loanProduct || ''} onValueChange={(value) => handleInputChange('loanProduct', value)}>
          <SelectTrigger className="mt-2">
            <SelectValue placeholder="-- Pilih Produk --" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="umum">Pinjaman Umum</SelectItem>
            <SelectItem value="umkm">Pinjaman UMKM</SelectItem>
            <SelectItem value="konsumtif">Pinjaman Konsumtif</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Sektor Pinjaman</Label>
        <Select value={data.loanSector || ''} onValueChange={(value) => handleInputChange('loanSector', value)}>
          <SelectTrigger className="mt-2">
            <SelectValue placeholder="-- Pilih Sektor --" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="perdagangan">Perdagangan</SelectItem>
            <SelectItem value="pertanian">Pertanian</SelectItem>
            <SelectItem value="jasa">Jasa</SelectItem>
            <SelectItem value="konsumtif">Konsumtif</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Tujuan Pinjaman</Label>
        <Textarea 
          placeholder="Jelaskan tujuan penggunaan pinjaman" 
          rows={3} 
          className="mt-2"
          value={data.loanPurpose || ''}
          onChange={(e) => handleInputChange('loanPurpose', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Bunga/Tahun (%)</Label>
          <Input 
            type="number" 
            placeholder="12" 
            className="mt-2"
            value={data.interestRate || ''}
            onChange={(e) => handleInputChange('interestRate', e.target.value)}
          />
        </div>
        <div>
          <Label>Jangka Waktu</Label>
          <Select value={data.loanTerm || ''} onValueChange={(value) => handleInputChange('loanTerm', value)}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Pilih" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="6">6 Bulan</SelectItem>
              <SelectItem value="12">12 Bulan</SelectItem>
              <SelectItem value="24">24 Bulan</SelectItem>
              <SelectItem value="36">36 Bulan</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label>Besar Pinjaman (Rp)</Label>
        <Input 
          type="number" 
          placeholder="15000000" 
          className="mt-2"
          value={data.loanAmount || ''}
          onChange={(e) => handleInputChange('loanAmount', e.target.value)}
        />
      </div>

      <VerificationModal
        isOpen={showKtpModal}
        onClose={() => setShowKtpModal(false)}
        onConfirm={confirmKtpVerification}
        title="Konfirmasi Verifikasi"
        message="Apakah Anda yakin ingin memverifikasi data KTP ini?"
      />

      <VerificationModal
        isOpen={showPhoneModal}
        onClose={() => setShowPhoneModal(false)}
        onConfirm={confirmPhoneVerification}
        title="Konfirmasi Verifikasi"
        message="Apakah Anda yakin ingin memverifikasi nomor HP ini?"
      />
    </div>
  );
}