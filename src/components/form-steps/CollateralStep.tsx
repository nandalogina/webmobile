import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent } from '../ui/card';
import { Upload, Plus } from 'lucide-react';
import { LoanApplicationData } from '../../App';
import { toast } from "sonner@2.0.3";

interface CollateralStepProps {
  data: LoanApplicationData;
  onUpdateData: (data: Partial<LoanApplicationData>) => void;
}

export function CollateralStep({ data, onUpdateData }: CollateralStepProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      toast.success('File agunan berhasil dipilih');
    }
  };

  const handleInputChange = (field: keyof LoanApplicationData, value: string) => {
    onUpdateData({ [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>Jenis Agunan</Label>
        <Select value={data.collateralType || ''} onValueChange={(value) => handleInputChange('collateralType', value)}>
          <SelectTrigger className="mt-2">
            <SelectValue placeholder="-- Pilih Jenis --" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sertifikat">Sertifikat Tanah/Rumah</SelectItem>
            <SelectItem value="bpkb">BPKB Kendaraan</SelectItem>
            <SelectItem value="emas">Emas/Logam Mulia</SelectItem>
            <SelectItem value="lainnya">Lainnya</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Estimasi Nilai Agunan (Rp)</Label>
        <Input 
          type="number" 
          placeholder="50000000" 
          className="mt-2"
          value={data.collateralValue || ''}
          onChange={(e) => handleInputChange('collateralValue', e.target.value)}
        />
      </div>

      <div>
        <Label>Keterangan Agunan</Label>
        <Textarea 
          placeholder="Detail agunan, contoh: Luas tanah 200m², lokasi Jl. Dewi Sartika No. 5 atau Honda Beat 2020, warna merah, plat DK 1234 XY" 
          rows={3} 
          className="mt-2"
          value={data.collateralDescription || ''}
          onChange={(e) => handleInputChange('collateralDescription', e.target.value)}
        />
      </div>

      <div>
        <Label>Upload Dokumen Agunan</Label>
        <Card className="mt-2 border-2 border-dashed border-gray-300">
          <CardContent className="p-6 text-center">
            <input
              type="file"
              id="fileAgunan"
              accept=".jpg,.png,.pdf"
              className="hidden"
              onChange={handleFileChange}
            />
            <button
              type="button"
              onClick={() => document.getElementById('fileAgunan')?.click()}
              className="text-purple-600 hover:text-purple-700"
            >
              <Plus className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">Tap untuk upload</p>
              <p className="text-xs text-gray-500">JPG, PNG, atau PDF</p>
            </button>
            {selectedFile && (
              <div className="mt-2 text-sm text-green-600">
                File dipilih: {selectedFile.name}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}