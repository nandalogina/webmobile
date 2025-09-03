import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { LoanApplicationData } from '../App';
import { Progress } from './ui/progress';
import { CheckCircle, Clock, FileText, User, Building, ChevronRight, Menu } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { StatusManagementModal } from './StatusManagementModal';

interface DashboardProps {
  onStartApplication: () => void;
  currentApplicationData: LoanApplicationData;
  allApplications: LoanApplicationData[];
  onUpdateStatus: (applicationId: string, newStatus: LoanApplicationData['status']) => void;
  onViewChange: (view: 'dashboard' | 'form' | 'profile') => void;
}

export function Dashboard({ 
  onStartApplication, 
  currentApplicationData, 
  allApplications, 
  onUpdateStatus,
  onViewChange 
}: DashboardProps) {
  const [showLoanMenu, setShowLoanMenu] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<LoanApplicationData | null>(null);
  const [showStatusModal, setShowStatusModal] = useState(false);

  // Updated status labels
  const getStatsData = () => {
    const pengajuanBaru = allApplications.filter(app => app.status === 'pengajuan_baru').length;
    const disetujui = allApplications.filter(app => app.status === 'disetujui').length;
    const ditolak = allApplications.filter(app => app.status === 'ditolak').length;
    const dicairkan = allApplications.filter(app => app.status === 'dicairkan').length;

    return [
      { label: 'Pengajuan Baru', value: pengajuanBaru, color: 'bg-blue-50 text-blue-600' },
      { label: 'Disetujui', value: disetujui, color: 'bg-green-50 text-green-600' },
      { label: 'Ditolak', value: ditolak, color: 'bg-red-50 text-red-600' },
      { label: 'Dicairkan', value: dicairkan, color: 'bg-purple-50 text-purple-600' },
    ];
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

  const groupApplicationsByStatus = () => {
    const grouped = {
      pengajuan_baru: allApplications.filter(app => app.status === 'pengajuan_baru'),
      menunggu_verifikasi: allApplications.filter(app => app.status === 'menunggu_verifikasi'),
      disetujui: allApplications.filter(app => app.status === 'disetujui'),
      dicairkan: allApplications.filter(app => app.status === 'dicairkan'),
      ditolak: allApplications.filter(app => app.status === 'ditolak'),
    };
    return grouped;
  };

  // Check if there's an active application
  const hasActiveApplication = currentApplicationData.createdAt || Object.keys(currentApplicationData).length > 0;
  
  // Calculate progress based on filled data
  const getApplicationProgress = () => {
    const fields = [
      currentApplicationData.customerName,
      currentApplicationData.nik,
      currentApplicationData.phoneNumber,
      currentApplicationData.loanAmount,
      currentApplicationData.collateralType,
      currentApplicationData.guarantorName,
      currentApplicationData.biCheckingCompleted
    ];
    const filledFields = fields.filter(field => field).length;
    return Math.round((filledFields / fields.length) * 100);
  };

  const getCurrentStatusText = () => {
    if (currentApplicationData.biCheckingCompleted) return 'Siap Diajukan';
    if (currentApplicationData.currentStep && currentApplicationData.currentStep > 3) return 'Hampir Selesai';
    if (currentApplicationData.currentStep && currentApplicationData.currentStep > 1) return 'Dalam Proses';
    return 'Baru Dimulai';
  };

  const getCurrentStatusColor = () => {
    if (currentApplicationData.biCheckingCompleted) return 'bg-green-100 text-green-700';
    if (currentApplicationData.currentStep && currentApplicationData.currentStep > 3) return 'bg-blue-100 text-blue-700';
    if (currentApplicationData.currentStep && currentApplicationData.currentStep > 1) return 'bg-yellow-100 text-yellow-700';
    return 'bg-gray-100 text-gray-700';
  };

  const recentApplications = allApplications.slice(-3).reverse();

  const handleStatusUpdate = (applicationId: string, newStatus: LoanApplicationData['status']) => {
    onUpdateStatus(applicationId, newStatus);
  };

  const handleCardClick = (application: LoanApplicationData) => {
    setSelectedApplication(application);
    setShowStatusModal(true);
  };

  const handleCloseModal = () => {
    setShowStatusModal(false);
    setSelectedApplication(null);
  };

  return (
    <div className="p-4 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3">
        {getStatsData().map((stat, index) => (
          <Card key={index} className={`${stat.color} border-0`}>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-gray-600 mt-1">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Loan Menu */}
      <div>
        <Collapsible open={showLoanMenu} onOpenChange={setShowLoanMenu}>
          <CollapsibleTrigger asChild>
            <Button 
              variant="outline" 
              className="w-full justify-between"
            >
              <div className="flex items-center">
                <Menu className="w-4 h-4 mr-2" />
                Menu Pinjaman
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${showLoanMenu ? 'rotate-90' : ''}`} />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3">
            <Card>
              <CardContent className="p-4 space-y-4">
                {Object.entries(groupApplicationsByStatus()).map(([statusKey, apps]) => (
                  apps.length > 0 && (
                    <div key={statusKey}>
                      <h4 className="font-medium text-sm text-gray-700 mb-2">
                        {getStatusLabel(statusKey)}
                      </h4>
                      <div className="space-y-2 ml-4">
                        {apps.map((app) => (
                          <div 
                            key={app.customerId} 
                            className="flex justify-between items-center text-sm cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                            onClick={() => handleCardClick(app)}
                          >
                            <span>#{app.customerId}</span>
                            <span className="text-gray-600">{app.customerName}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                ))}
                {allApplications.length === 0 && (
                  <p className="text-sm text-gray-500 text-center">Belum ada pinjaman</p>
                )}
              </CardContent>
            </Card>
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Current Application Progress */}
      {hasActiveApplication && (
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Pengajuan Saat Ini</h3>
          <Card className="shadow-sm border-l-4 border-l-purple-500">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-base font-semibold text-gray-800">
                    {currentApplicationData.customerName || 'Aplikasi Baru'}
                  </CardTitle>
                  <p className="text-sm text-gray-600">
                    ID: #{currentApplicationData.customerId}
                  </p>
                  <p className="text-sm text-gray-600">
                    {currentApplicationData.createdAt 
                      ? `Dimulai: ${new Date(currentApplicationData.createdAt).toLocaleDateString('id-ID')}`
                      : 'Pengajuan baru'
                    }
                  </p>
                </div>
                <Badge className={`${getCurrentStatusColor()} text-xs px-2 py-1`}>
                  {getCurrentStatusText()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">Progress</span>
                    <span className="text-sm font-medium text-purple-600">{getApplicationProgress()}%</span>
                  </div>
                  <Progress value={getApplicationProgress()} className="h-2" />
                </div>
                
                {currentApplicationData.loanAmount && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Nominal:</span>
                    <span className="font-semibold">Rp {parseInt(currentApplicationData.loanAmount).toLocaleString('id-ID')}</span>
                  </div>
                )}
                
                <div className="grid grid-cols-4 gap-2 mt-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      currentApplicationData.customerName ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <User className="w-4 h-4" />
                    </div>
                    <span className="text-xs mt-1 text-center">Data Diri</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      currentApplicationData.collateralType ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <Building className="w-4 h-4" />
                    </div>
                    <span className="text-xs mt-1 text-center">Agunan</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      currentApplicationData.guarantorName ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <FileText className="w-4 h-4" />
                    </div>
                    <span className="text-xs mt-1 text-center">Penjamin</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      currentApplicationData.biCheckingCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <span className="text-xs mt-1 text-center">BI Check</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Recent Applications */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Pengajuan Terbaru</h3>
        <div className="space-y-3">
          {recentApplications.length > 0 ? (
            recentApplications.map((app) => (
              <Card key={app.customerId} className="shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4" onClick={() => handleCardClick(app)}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-gray-800">{app.customerName || 'Tidak Diketahui'}</p>
                      <p className="text-sm text-gray-600">ID: #{app.customerId}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={`${getStatusColor(app.status)} text-xs px-2 py-1`}>
                        {getStatusLabel(app.status)}
                      </Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-6 w-6 p-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Menu className="w-3 h-3" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            handleStatusUpdate(app.customerId!, 'disetujui');
                          }}>
                            Setujui
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            handleStatusUpdate(app.customerId!, 'ditolak');
                          }}>
                            Tolak
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            handleStatusUpdate(app.customerId!, 'dicairkan');
                          }}>
                            Cairkan
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                  {app.loanAmount && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Nominal:</span>
                      <span className="font-semibold">Rp {parseInt(app.loanAmount).toLocaleString('id-ID')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tanggal:</span>
                    <span>{app.createdAt ? new Date(app.createdAt).toLocaleDateString('id-ID') : '-'}</span>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="shadow-sm">
              <CardContent className="p-4 text-center text-gray-500">
                <p>Belum ada pengajuan</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Status Management Modal */}
      <StatusManagementModal
        isOpen={showStatusModal}
        onClose={handleCloseModal}
        application={selectedApplication}
        onUpdateStatus={handleStatusUpdate}
      />
    </div>
  );
}