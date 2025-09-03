import React, { useState } from 'react';
import { Label } from '../ui/label';
import { Card, CardContent } from '../ui/card';
import { Plus } from 'lucide-react';
import { toast } from "sonner@2.0.3";

interface UploadedFile {
  ktpNasabah: File | null;
  ktpPJ: File | null;
  slipGaji: File | null;
  suratPernyataan: File | null;
}

export function UploadStep() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile>({
    ktpNasabah: null,
    ktpPJ: null,
    slipGaji: null,
    suratPernyataan: null,
  });

  const handleFileChange = (type: keyof UploadedFile) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFiles(prev => ({ ...prev, [type]: file }));
      const fileTypeLabels = {
        ktpNasabah: 'KTP nasabah',
        ktpPJ: 'KTP penanggung jawab',
        slipGaji: 'Slip gaji',
        suratPernyataan: 'Surat pernyataan'
      };
      toast.success(`${fileTypeLabels[type]} berhasil dipilih`);
    }
  };

  const uploadFields = [
    {
      id: 'ktpNasabah',
      label: 'Foto KTP Nasabah',
      accept: '.jpg,.png',
      uploadText: 'Upload KTP'
    },
    {
      id: 'ktpPJ',
      label: 'Foto KTP Penanggung Jawab',
      accept: '.jpg,.png',
      uploadText: 'Upload KTP'
    },
    {
      id: 'slipGaji',
      label: 'Slip Gaji/Dokumen Pendukung',
      accept: '.jpg,.png,.pdf',
      uploadText: 'Upload Dokumen'
    },
    {
      id: 'suratPernyataan',
      label: 'Surat Pernyataan (Opsional)',
      accept: '.jpg,.png,.pdf',
      uploadText: 'Upload Surat'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Upload Dokumen Pendukung</h3>
        <p className="text-sm text-gray-600">Pastikan foto jelas dan tidak buram</p>
      </div>

      <div className="space-y-4">
        {uploadFields.map((field) => (
          <Card key={field.id} className="border border-gray-300">
            <CardContent className="p-4">
              <Label className="flex items-center text-gray-700 mb-3 text-sm font-medium">
                {field.label}
              </Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <input
                  type="file"
                  id={field.id}
                  accept={field.accept}
                  className="hidden"
                  onChange={handleFileChange(field.id as keyof UploadedFile)}
                />
                <button
                  type="button"
                  onClick={() => document.getElementById(field.id)?.click()}
                  className="text-purple-600 hover:text-purple-700"
                >
                  <Plus className="w-6 h-6 mx-auto mb-1" />
                  <p className="text-xs">{field.uploadText}</p>
                </button>
                {uploadedFiles[field.id as keyof UploadedFile] && (
                  <div className="mt-2 text-xs text-green-600">
                    File dipilih: {uploadedFiles[field.id as keyof UploadedFile]?.name}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}