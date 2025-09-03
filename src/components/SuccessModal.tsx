import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm mx-4">
        <DialogHeader>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✅</span>
            </div>
            <DialogTitle className="text-lg font-semibold mb-2 text-gray-800">
              Pengajuan Berhasil!
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-600 mb-6">
              Pengajuan pinjaman Anda telah dikirim ke admin untuk diproses. 
              Anda akan mendapat notifikasi dalam 1-2 hari kerja.
            </DialogDescription>
          </div>
        </DialogHeader>
        <Button 
          onClick={onClose}
          className="w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 font-medium"
        >
          Kembali ke Dashboard
        </Button>
      </DialogContent>
    </Dialog>
  );
}