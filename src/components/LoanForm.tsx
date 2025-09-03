import React, { useState } from 'react';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { GeneralInfoStep } from './form-steps/GeneralInfoStep';
import { CollateralStep } from './form-steps/CollateralStep';
import { GuarantorStep } from './form-steps/GuarantorStep';
import { UploadStep } from './form-steps/UploadStep';
import { BiCheckingStep } from './form-steps/BiCheckingStep';
import { SuccessModal } from './SuccessModal';
import { LoanApplicationData } from '../App';
import { toast } from "sonner@2.0.3";

interface LoanFormProps {
  currentStep: number;
  onStepChange: (step: number) => void;
  onGoToDashboard: () => void;
  applicationData: LoanApplicationData;
  onUpdateData: (data: Partial<LoanApplicationData>) => void;
  onSubmitApplication: (data: LoanApplicationData) => void;
}

export function LoanForm({ currentStep, onStepChange, onGoToDashboard, applicationData, onUpdateData, onSubmitApplication }: LoanFormProps) {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [biCheckingCompleted, setBiCheckingCompleted] = useState(false);

  const stepTitles = [
    'General',
    'Agunan',
    'Penanggung Jawab',
    'Upload',
    'BI Check'
  ];

  const handleNext = () => {
    if (currentStep < 5) {
      onStepChange(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep === 1) {
      onGoToDashboard();
    } else {
      onStepChange(currentStep - 1);
    }
  };

  const handleSave = () => {
    toast.success('Data berhasil disimpan sebagai draft');
  };

  const handleSubmit = () => {
    // Basic validation
    if (currentStep !== 5 || (!biCheckingCompleted && !applicationData.biCheckingCompleted)) {
      toast.error('Lengkapi semua tahap sebelum mengajukan!');
      return;
    }
    
    // Submit the application
    onSubmitApplication(applicationData);
    setShowSuccessModal(true);
  };

  const handleTabClick = (step: number) => {
    onStepChange(step);
  };

  const handleBiCheckingComplete = (result: LoanApplicationData['biCheckingResult']) => {
    setBiCheckingCompleted(true);
    onUpdateData({
      biCheckingCompleted: true,
      biCheckingResult: result
    });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <GeneralInfoStep data={applicationData} onUpdateData={onUpdateData} />;
      case 2:
        return <CollateralStep data={applicationData} onUpdateData={onUpdateData} />;
      case 3:
        return <GuarantorStep data={applicationData} onUpdateData={onUpdateData} />;
      case 4:
        return <UploadStep data={applicationData} onUpdateData={onUpdateData} />;
      case 5:
        return (
          <BiCheckingStep 
            onComplete={handleBiCheckingComplete} 
            isCompleted={biCheckingCompleted || applicationData.biCheckingCompleted || false}
            data={applicationData}
            onUpdateData={onUpdateData}
          />
        );
      default:
        return <GeneralInfoStep data={applicationData} onUpdateData={onUpdateData} />;
    }
  };

  const getButtonText = () => {
    if (currentStep === 5 && (biCheckingCompleted || applicationData.biCheckingCompleted)) {
      return 'Selesai';
    }
    return 'Lanjutkan';
  };

  const getButtonAction = () => {
    if (currentStep === 5 && (biCheckingCompleted || applicationData.biCheckingCompleted)) {
      return () => onGoToDashboard(); // Just go back to dashboard as it's already submitted
    }
    return handleNext;
  };

  return (
    <>
      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="px-4 py-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-medium text-gray-600">Progress</span>
            <span className="text-xs font-medium text-purple-600">
              {currentStep} of 5
            </span>
          </div>
          <Progress value={(currentStep / 5) * 100} className="h-1" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex text-xs font-medium text-gray-600 bg-gray-50 border-b overflow-x-auto">
        {stepTitles.map((title, index) => (
          <button
            key={index}
            onClick={() => handleTabClick(index + 1)}
            className={`flex-shrink-0 px-3 py-3 text-center whitespace-nowrap ${
              currentStep === index + 1
                ? 'text-purple-600 bg-white border-b-2 border-purple-600'
                : ''
            }`}
          >
            {title}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-4">
        {renderStep()}
      </div>

      {/* Form Navigation Buttons */}
      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200 p-4">
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handlePrevious}
            className="flex-1"
          >
            {currentStep === 1 ? 'Dashboard' : 'Kembali'}
          </Button>
          <Button
            variant="outline"
            onClick={handleSave}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
          >
            Simpan
          </Button>
          {(currentStep < 5 || (currentStep === 5 && (biCheckingCompleted || applicationData.biCheckingCompleted))) && (
            <Button
              onClick={getButtonAction()}
              className={`flex-1 ${
                currentStep === 5 && (biCheckingCompleted || applicationData.biCheckingCompleted)
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-purple-600 hover:bg-purple-700'
              }`}
            >
              {getButtonText()}
            </Button>
          )}
        </div>
      </div>

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => {
          setShowSuccessModal(false);
          onGoToDashboard();
        }}
      />
    </>
  );
}