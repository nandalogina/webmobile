import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { LoanApplicationData } from '../App';
import { User, Phone, CreditCard, Building2, FileText, Calendar, DollarSign } from 'lucide-react';

interface StatusManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  application: LoanApplicationData | null;
  onUpdateStatus: (applicationId: string, newStatus: LoanApplicationData['status']) => void;
}

export function StatusManagementModal({
  isOpen,
  onClose,
  application,
  onUpdateStatus
}: StatusManagementModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<LoanApplicationData['status']>(application?.status);

  if (!application) return null;

  const getStatusLabel = (status?: string) => {
    switch (status) {
      case 'pengajuan_baru': return 'Pengajuan Baru';
      case 'menunggu_verifikasi': return 'Menunggu Verifikasi';
      case 'disetujui': return 'Disetujui';
      case 'ditolak': return 'Ditolak';
      case 'dicairkan': return 'Dicairkan';
      default: return 'Tidak Diketahui';
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'pengajuan_baru': return 'bg-blue-100 text-blue-700';
      case 'menunggu_verifikasi': return 'bg-yellow-100 text-yellow-700';
      case 'disetujui': return 'bg-green-100 text-green-700';
      case 'ditolak': return 'bg-red-100 text-red-700';
      case 'dicairkan': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getAvailableStatuses = () => {
    const currentStatus = application.status;
    switch (currentStatus) {
      case 'pengajuan_baru':
        return [
          { value: 'menunggu_verifikasi', label: 'Menunggu Verifikasi' },
          { value: 'ditolak', label: 'Ditolak' }
        ];
      case 'menunggu_verifikasi':
        return [
          { value: 'disetujui', label: 'Disetujui' },
          { value: 'ditolak', label: 'Ditolak' }
        ];
      case 'disetujui':
        return [
          { value: 'dicairkan', label: 'Dicairkan' },
          { value: 'ditolak', label: 'Ditolak' }
        ];
      default:
        return [];
    }
  };

  const handleUpdateStatus = () => {
    if (selectedStatus && application.customerId) {
      onUpdateStatus(application.customerId, selectedStatus);
      onClose();
    }
  };

  const formatCurrency = (amount?: string) => {
    if (!amount) return '-';
    return `Rp ${parseInt(amount).toLocaleString('id-ID')}`;
  };

  const formatDate = (date?: Date) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const availableStatuses = getAvailableStatuses();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Detail Pinjaman</span>
            <Badge className={`${getStatusColor(application.status)} text-xs px-3 py-1`}>
              {getStatusLabel(application.status)}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            Lihat detail aplikasi pinjaman dan kelola status persetujuan
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Customer Info */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">{application.customerName || '-'}</p>
                <p className="text-sm text-gray-600">ID: #{application.customerId}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-gray-600">NIK</p>
                  <p className="font-medium">{application.nik || '-'}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-gray-600">Telepon</p>
                  <p className="font-medium">{application.phoneNumber || '-'}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Loan Info */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-gray-600">Nominal Pinjaman</p>
                  <p className="font-semibold text-green-600">{formatCurrency(application.loanAmount)}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-gray-600">Produk</p>
                  <p className="font-medium capitalize">{application.loanProduct || '-'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Building2 className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-gray-600">Jenis Agunan</p>
                  <p className="font-medium capitalize">{application.collateralType || '-'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-gray-600">Tanggal Pengajuan</p>
                  <p className="font-medium">{formatDate(application.createdAt)}</p>
                </div>
              </div>
            </div>

            {application.guarantorName && (
              <div className="text-sm">
                <p className="text-gray-600">Penjamin</p>
                <p className="font-medium">{application.guarantorName}</p>
              </div>
            )}

            {application.collector && (
              <div className="text-sm">
                <p className="text-gray-600">Collector</p>
                <p className="font-medium">{application.collector}</p>
              </div>
            )}
          </div>

          {/* Status Management */}
          {availableStatuses.length > 0 && (
            <>
              <Separator />
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-gray-800 mb-2">Ubah Status Pinjaman</p>
                  <Select 
                    value={selectedStatus} 
                    onValueChange={(value) => setSelectedStatus(value as LoanApplicationData['status'])}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih status baru" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableStatuses.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </>
          )}
        </div>

        <DialogFooter className="flex space-x-2">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Tutup
          </Button>
          {availableStatuses.length > 0 && selectedStatus && selectedStatus !== application.status && (
            <Button onClick={handleUpdateStatus} className="flex-1">
              Update Status
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}