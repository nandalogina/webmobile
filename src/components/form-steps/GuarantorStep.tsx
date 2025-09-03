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

interface GuarantorStepProps {
  data: LoanApplicationData;
  onUpdateData: (data: Partial<LoanApplicationData>) => void;
}

export function GuarantorStep({ data, onUpdateData }: GuarantorStepProps) {
  const [nikValue, setNikValue] = useState(data.guarantorNik || '');
  const [showKtpModal, setShowKtpModal] = useState(false);
  const [ktpVerified, setKtpVerified] = useState(data.guarantorKtpVerified || false);
  const [ktpLoading, setKtpLoading] = useState(false);

  const handleKtpVerification = () => {
    if (!nikValue.trim()) {
      toast.error('Masukkan NIK penanggung jawab terlebih dahulu!');
      return;
    }
    setShowKtpModal(true);
  };

  const confirmKtpVerification = () => {
    setShowKtpModal(false);
    setKtpLoading(true);
    setTimeout(() => {
      setKtpLoading(false);
      setKtpVerified(true);
      onUpdateData({ guarantorKtpVerified: true });
    }, 3000);
  };

  const handleInputChange = (field: keyof LoanApplicationData, value: string) => {
    onUpdateData({ [field]: value });
    
    // Update local state for NIK
    if (field === 'guarantorNik') setNikValue(value);
  };

  const ktpData = {
    nama: 'SARI WULANDARI',
    tempatLahir: 'JAKARTA',
    tanggalLahir: '15-08-1990'
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>Nama Penanggung Jawab</Label>
        <Input 
          className="mt-2" 
          value={data.guarantorName || ''}
          onChange={(e) => handleInputChange('guarantorName', e.target.value)}
        />
      </div>

      <div>
        <Label>NIK Penanggung Jawab</Label>
        <div className="flex gap-2 mt-2">
          <Input
            placeholder="Masukkan NIK"
            value={nikValue}
            onChange={(e) => handleInputChange('guarantorNik', e.target.value)}
            className="flex-1"
          />
          <Button
            onClick={handleKtpVerification}
            className="bg-blue-600 hover:bg-blue-700 text-xs px-4"
          >
            Verifikasi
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
            title="Data KTP Penanggung Jawab"
            data={ktpData}
            icon="✅"
          />
        )}
      </div>

      <div>
        <Label>Alamat Penanggung Jawab</Label>
        <Textarea 
          placeholder="Alamat lengkap penanggung jawab" 
          rows={3} 
          className="mt-2"
          value={data.guarantorAddress || ''}
          onChange={(e) => handleInputChange('guarantorAddress', e.target.value)}
        />
      </div>

      <div>
        <Label>No. HP Penanggung Jawab</Label>
        <Input 
          placeholder="08xxxxxxxxxx" 
          className="mt-2" 
          value={data.guarantorPhone || ''}
          onChange={(e) => handleInputChange('guarantorPhone', e.target.value)}
        />
      </div>

      <div>
        <Label>Hubungan dengan Peminjam</Label>
        <Select value={data.guarantorRelation || ''} onValueChange={(value) => handleInputChange('guarantorRelation', value)}>
          <SelectTrigger className="mt-2">
            <SelectValue placeholder="-- Pilih Hubungan --" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="saudara">Saudara</SelectItem>
            <SelectItem value="teman">Teman</SelectItem>
            <SelectItem value="rekan">Rekan Kerja</SelectItem>
            <SelectItem value="tetangga">Tetangga</SelectItem>
            <SelectItem value="orangtua">Orang Tua</SelectItem>
            <SelectItem value="anak">Anak</SelectItem>
            <SelectItem value="pasangan">Pasangan</SelectItem>
            <SelectItem value="lainnya">Lainnya</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Pekerjaan</Label>
        <Input 
          placeholder="Pekerjaan penanggung jawab" 
          className="mt-2" 
          value={data.guarantorJob || ''}
          onChange={(e) => handleInputChange('guarantorJob', e.target.value)}
        />
      </div>

      <VerificationModal
        isOpen={showKtpModal}
        onClose={() => setShowKtpModal(false)}
        onConfirm={confirmKtpVerification}
        title="Konfirmasi Verifikasi"
        message="Apakah Anda yakin ingin memverifikasi data KTP penanggung jawab?"
      />
    </div>
  );
}