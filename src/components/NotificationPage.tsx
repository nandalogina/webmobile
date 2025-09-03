import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Bell, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { LoanApplicationData } from '../App';

interface NotificationPageProps {
  allApplications: LoanApplicationData[];
}

export function NotificationPage({ allApplications }: NotificationPageProps) {
  // Generate notifications based on application status changes
  const generateNotifications = () => {
    const notifications = [];
    
    // Mock notifications for demonstration
    const mockNotifications = [
      {
        id: '1',
        type: 'success',
        title: 'Pengajuan Disetujui',
        message: 'Pinjaman atas nama JUNI MARDANI (#0001) telah disetujui. Selanjutnya menunggu proses pencairan.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        customerName: 'JUNI MARDANI',
        customerId: '0001',
        status: 'disetujui'
      },
      {
        id: '2',
        type: 'info',
        title: 'Verifikasi Agunan Selesai',
        message: 'Pinjaman atas nama SITI AMINAH (#0002) telah selesai verifikasi agunan. Selanjutnya menunggu verifikasi penjamin dan hasil BI Checking.',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        customerName: 'SITI AMINAH',
        customerId: '0002',
        status: 'menunggu_verifikasi'
      },
      {
        id: '3',
        type: 'warning',
        title: 'Dokumen Perlu Dilengkapi',
        message: 'Pinjaman atas nama BUDI SANTOSO (#0003) memerlukan dokumen tambahan. Harap hubungi nasabah untuk melengkapi berkas.',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        customerName: 'BUDI SANTOSO',
        customerId: '0003',
        status: 'pengajuan_baru'
      },
      {
        id: '4',
        type: 'success',
        title: 'Pinjaman Dicairkan',
        message: 'Pinjaman atas nama MAYA SARI (#0004) sebesar Rp 10.000.000 telah berhasil dicairkan ke rekening nasabah.',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        customerName: 'MAYA SARI',
        customerId: '0004',
        status: 'dicairkan'
      }
    ];

    // Add real notifications from applications
    allApplications.forEach(app => {
      if (app.status === 'menunggu_verifikasi') {
        notifications.push({
          id: `app-${app.customerId}`,
          type: 'info',
          title: 'Pengajuan Diterima',
          message: `Pinjaman atas nama ${app.customerName} (#${app.customerId}) telah diterima dan menunggu verifikasi admin.`,
          timestamp: app.lastUpdated || app.createdAt || new Date(),
          customerName: app.customerName || 'Tidak Diketahui',
          customerId: app.customerId || '',
          status: app.status
        });
      }
    });

    return [...mockNotifications, ...notifications].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-orange-600" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusBadgeColor = (status?: string) => {
    switch (status) {
      case 'pengajuan_baru': return 'bg-blue-100 text-blue-700';
      case 'menunggu_verifikasi': return 'bg-yellow-100 text-yellow-700';
      case 'disetujui': return 'bg-green-100 text-green-700';
      case 'ditolak': return 'bg-red-100 text-red-700';
      case 'dicairkan': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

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

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes} menit yang lalu`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)} jam yang lalu`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)} hari yang lalu`;
    }
  };

  const notifications = generateNotifications();

  return (
    <div className="p-4 space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold">Notifikasi</h2>
        <p className="text-sm text-gray-600 mt-1">Update progress pengajuan pinjaman</p>
      </div>

      {notifications.length === 0 ? (
        <Card>
          <CardContent className="p-6 text-center">
            <Bell className="w-12 h-12 mx-auto text-gray-400 mb-3" />
            <p className="text-gray-500">Belum ada notifikasi</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <Card key={notification.id} className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm">
                          {notification.title}
                        </p>
                        <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-gray-500">
                              ID: #{notification.customerId}
                            </span>
                            <Badge className={`${getStatusBadgeColor(notification.status)} text-xs px-2 py-1`}>
                              {getStatusLabel(notification.status)}
                            </Badge>
                          </div>
                          <span className="text-xs text-gray-500">
                            {formatTimeAgo(new Date(notification.timestamp))}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}