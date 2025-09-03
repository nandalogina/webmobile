import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { LoanForm } from './components/LoanForm';
import { Header } from './components/Header';
import { BottomNavigation } from './components/BottomNavigation';
import { FloatingActionButton } from './components/FloatingActionButton';
import { LoginPage } from './components/LoginPage';
import { ProfilePage } from './components/ProfilePage';
import { NotificationPage } from './components/NotificationPage';
import { toast } from "sonner@2.0.3";
import { Toaster } from "./components/ui/sonner";

export interface UserData {
  username: string;
  email: string;
  fullName: string;
}

export interface LoanApplicationData {
  // General Info
  accountNumber?: string;
  customerId?: string;
  nik?: string;
  customerName?: string;
  address?: string;
  phoneNumber?: string;
  unitMember?: string;
  collector?: string;
  date?: string;
  loanProduct?: string;
  loanSector?: string;
  loanPurpose?: string;
  interestRate?: string;
  loanTerm?: string;
  loanAmount?: string;
  
  // Collateral
  collateralType?: string;
  collateralValue?: string;
  collateralDescription?: string; // Changed from collateralLocation
  
  // Guarantor
  guarantorName?: string;
  guarantorNik?: string;
  guarantorAddress?: string;
  guarantorPhone?: string;
  guarantorRelation?: string;
  guarantorJob?: string;
  
  // Verification Status
  ktpVerified?: boolean;
  phoneVerified?: boolean;
  guarantorKtpVerified?: boolean;
  
  // BI Checking
  biCheckingCompleted?: boolean;
  documentUploaded?: boolean;
  biCheckingResult?: {
    totalActiveLoans: string;
    totalDebtOtherInstitutions: string;
    debtDetails: { institution: string; amount: string }[];
  };
  
  // Status
  status?: 'pengajuan_baru' | 'menunggu_verifikasi' | 'disetujui' | 'ditolak' | 'dicairkan';
  
  // Metadata
  createdAt?: Date;
  lastUpdated?: Date;
  currentStep?: number;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'form' | 'profile' | 'notifications'>('dashboard');
  const [currentStep, setCurrentStep] = useState(1);
  const [loanApplicationData, setLoanApplicationData] = useState<LoanApplicationData>({});
  // Initialize with some mock data for demonstration
  const [allApplications, setAllApplications] = useState<LoanApplicationData[]>([
    {
      customerId: '0001',
      customerName: 'JUNI MARDANI',
      nik: '3573010606930001',
      phoneNumber: '081234567890',
      loanAmount: '15000000',
      loanProduct: 'umum',
      collateralType: 'sertifikat',
      collateralValue: '50000000',
      guarantorName: 'SARI WULANDARI',
      status: 'disetujui',
      collector: 'Ahmad Pratama',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      lastUpdated: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      biCheckingCompleted: true
    },
    {
      customerId: '0002',
      customerName: 'SITI AMINAH',
      nik: '3573020815900002',
      phoneNumber: '082345678901',
      loanAmount: '8500000',
      loanProduct: 'umkm',
      collateralType: 'bpkb',
      collateralValue: '25000000',
      guarantorName: 'BUDI SANTOSO',
      status: 'menunggu_verifikasi',
      collector: 'Ahmad Pratama',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      lastUpdated: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
      biCheckingCompleted: true
    },
    {
      customerId: '0003',
      customerName: 'MAYA SARI',
      nik: '3573030712850003',
      phoneNumber: '083456789012',
      loanAmount: '10000000',
      loanProduct: 'konsumtif',
      collateralType: 'emas',
      collateralValue: '30000000',
      guarantorName: 'RUDI HARTONO',
      status: 'dicairkan',
      collector: 'Siti Rahayu',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      lastUpdated: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      biCheckingCompleted: true
    }
  ]);
  const [nextCustomerId, setNextCustomerId] = useState(4);

  const generateCustomerId = () => {
    const id = nextCustomerId.toString().padStart(4, '0');
    setNextCustomerId(prev => prev + 1);
    return id;
  };

  const startLoanApplication = () => {
    const newCustomerId = generateCustomerId();
    setCurrentView('form');
    setCurrentStep(1);
    setLoanApplicationData({
      customerId: newCustomerId,
      collector: userData?.fullName || '',
      status: 'pengajuan_baru',
      createdAt: new Date(),
      lastUpdated: new Date(),
      currentStep: 1
    });
  };

  const handleLogin = (loginData: UserData) => {
    setUserData(loginData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUserData(null);
    setIsLoggedIn(false);
    setCurrentView('dashboard');
  };

  const goToDashboard = () => {
    setCurrentView('dashboard');
    setCurrentStep(1);
  };

  const updateLoanData = (newData: Partial<LoanApplicationData>) => {
    setLoanApplicationData(prev => ({
      ...prev,
      ...newData,
      lastUpdated: new Date(),
      currentStep: currentStep
    }));
  };

  const goBack = () => {
    if (currentView === 'dashboard') {
      return;
    } else if (currentView === 'profile' || currentView === 'notifications') {
      setCurrentView('dashboard');
    } else if (currentStep === 1) {
      goToDashboard();
    } else {
      setCurrentStep(prev => prev - 1);
    }
  };

  const updateApplicationStatus = (applicationId: string, newStatus: LoanApplicationData['status']) => {
    setAllApplications(prev => 
      prev.map(app => 
        app.customerId === applicationId 
          ? { ...app, status: newStatus, lastUpdated: new Date() }
          : app
      )
    );
    
    // Show notification
    const application = allApplications.find(app => app.customerId === applicationId);
    if (application) {
      toast.success(`Status pinjaman ${application.customerName} (#${applicationId}) berubah menjadi ${getStatusLabel(newStatus)}`);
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

  if (!isLoggedIn) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white shadow-lg min-h-screen relative">
      <Header 
        currentView={currentView}
        onGoBack={goBack}
        userData={userData}
        onLogout={handleLogout}
        onProfileClick={() => setCurrentView('profile')}
      />
      
      <div className="pb-20">
        {currentView === 'dashboard' ? (
          <Dashboard 
            onStartApplication={startLoanApplication}
            currentApplicationData={loanApplicationData}
            allApplications={allApplications}
            onUpdateStatus={updateApplicationStatus}
            onViewChange={setCurrentView}
          />
        ) : currentView === 'profile' ? (
          <ProfilePage userData={userData} />
        ) : currentView === 'notifications' ? (
          <NotificationPage allApplications={allApplications} />
        ) : (
          <LoanForm 
            currentStep={currentStep}
            onStepChange={setCurrentStep}
            onGoToDashboard={goToDashboard}
            applicationData={loanApplicationData}
            onUpdateData={updateLoanData}
            onSubmitApplication={(applicationData) => {
              setAllApplications(prev => [...prev, applicationData]);
              setLoanApplicationData({});
              goToDashboard();
            }}
          />
        )}
      </div>

      {currentView === 'dashboard' && (
        <>
          <BottomNavigation onViewChange={setCurrentView} />
          <FloatingActionButton onClick={startLoanApplication} />
        </>
      )}

      <Toaster />
    </div>
  );
}