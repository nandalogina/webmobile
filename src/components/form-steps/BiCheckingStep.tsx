import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import { LoanApplicationData } from '../../App';
import { toast } from "sonner@2.0.3";

interface BiCheckingStepProps {
  onComplete: (result: LoanApplicationData['biCheckingResult']) => void;
  isCompleted: boolean;
  data: LoanApplicationData;
  onUpdateData: (data: Partial<LoanApplicationData>) => void;
}

export function BiCheckingStep({ onComplete, isCompleted, data, onUpdateData }: BiCheckingStepProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showStart, setShowStart] = useState(!isCompleted && !isLoading);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      onUpdateData({ documentUploaded: true });
      toast.success('Formulir permohonan pinjaman berhasil diupload');
    }
  };

  const handleStartBiChecking = () => {
    if (!data.documentUploaded && !selectedFile) {
      toast.error('Harap upload Formulir Permohonan Pinjaman terlebih dahulu!');
      return;
    }

    setShowStart(false);
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      const result = {
        totalActiveLoans: '1',
        totalDebtOtherInstitutions: 'Rp 100.000.000',
        debtDetails: [
          { institution: 'Bank ABC', amount: 'Rp 50.000.000' },
          { institution: 'Koperasi XYZ', amount: 'Rp 50.000.000' }
        ]
      };
      
      onUpdateData({ 
        biCheckingCompleted: true, 
        biCheckingResult: result,
        status: 'menunggu_verifikasi'
      });
      onComplete(result);
      
      // Show success notification
      toast.success('BI Checking selesai! Data telah dikirim ke admin untuk verifikasi.');
    }, 4000);
  };

  if (showStart) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">BI Checking</h3>
          <p className="text-sm text-gray-600">Upload dokumen dan mulai pengecekan riwayat kredit</p>
        </div>

        {/* Document Upload */}
        <Card className="border-2 border-dashed border-gray-300">
          <CardContent className="p-6 text-center">
            <input
              type="file"
              id="documentUpload"
              accept=".pdf,.jpg,.png"
              className="hidden"
              onChange={handleFileChange}
            />
            <button
              type="button"
              onClick={() => document.getElementById('documentUpload')?.click()}
              className="text-purple-600 hover:text-purple-700"
            >
              <Upload className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm font-medium">Upload Formulir Permohonan Pinjaman</p>
              <p className="text-xs text-gray-500 mt-1">PDF, JPG, atau PNG (Max 5MB)</p>
            </button>
            {(selectedFile || data.documentUploaded) && (
              <div className="mt-3 flex items-center justify-center text-green-600">
                <FileText className="w-4 h-4 mr-2" />
                <span className="text-sm">
                  {selectedFile ? selectedFile.name : 'Dokumen sudah diupload'}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {!data.documentUploaded && !selectedFile && (
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-4 flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-orange-800">Dokumen Wajib</p>
                <p className="text-xs text-orange-700 mt-1">
                  Upload Formulir Permohonan Pinjaman sebelum memulai BI Checking
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="text-center">
          <Button 
            onClick={handleStartBiChecking}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700"
            disabled={!data.documentUploaded && !selectedFile}
          >
            Mulai BI Checking
          </Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="mb-4">
          <div className="inline-block w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Sedang melakukan BI Checking</h3>
        <p className="text-sm text-gray-600">Mohon tunggu, proses ini memerlukan waktu beberapa saat...</p>
      </div>
    );
  }

  if (isCompleted && data.biCheckingResult) {
    return (
      <div>
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-2xl">✅</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800">BI Checking Selesai</h3>
          <p className="text-sm text-gray-600 mt-1">Data telah dikirim ke admin untuk verifikasi</p>
        </div>

        <div className="space-y-4">
          <Card className="border-gray-200 bg-gray-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-gray-800">
                Total Pinjaman Aktif
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-lg font-semibold text-purple-600">
                {data.biCheckingResult.totalActiveLoans} Pinjaman
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-200 bg-gray-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-gray-800">
                Total Hutang di Lembaga Lain
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-lg font-semibold text-red-600 mb-3">
                {data.biCheckingResult.totalDebtOtherInstitutions}
              </p>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Rincian Hutang:</p>
                {data.biCheckingResult.debtDetails.map((debt, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-600">{debt.institution}:</span>
                    <span className="font-medium">{debt.amount}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-blue-800 flex items-center">
                <span className="mr-2">ℹ️</span>
                Status Pengajuan
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-blue-700">
                Pengajuan telah dikirim ke admin untuk <strong>verifikasi</strong>. 
                Anda akan mendapat notifikasi ketika status berubah.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return null;
}