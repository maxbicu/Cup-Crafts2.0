'use client';

import { useState } from 'react';
import LanguageSelection from './components/LanguageSelection';
import MugTypeSelection from './components/MugTypeSelection';
import DesignEditor from './components/DesignEditor';
import OrderConfirmation from './components/OrderConfirmation';
import UserInformation from './components/UserInformation';
import PaymentWindow from './components/PaymentWindow';
import OrderComplete from './components/OrderComplete';

export default function Home() {
  type Language = 'en' | 'ru' | 'ro';
  type MugType = 'white' | 'colored_inside' | 'colored_handle';

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('en');
  const [selectedMugType, setSelectedMugType] = useState<MugType>('white');
  const [design, setDesign] = useState({
    text: '',
    image: null as string | null,
    textStyle: {
      fontSize: 24,
      fontFamily: 'Arial',
      color: '#000000',
      position: { x: 150, y: 150 }
    },
    imagePosition: { x: 16, y: 16 },
    imageScale: 1
  });
  const [orderData, setOrderData] = useState({ 
    quantity: 1, 
    totalPrice: 150,
    mugType: 'white',
    productName: 'Custom Mug'
  });
  const [userInfo, setUserInfo] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phone: '',
    email: ''
  });

  const translations = {
    en: {
      title: 'Cup & Crafts',
      subtitle: 'Design Your Perfect Mug'
    },
    ru: {
      title: 'Cup & Crafts',
      subtitle: 'Создайте Свою Идеальную Кружку'
    },
    ro: {
      title: 'Cup & Crafts',
      subtitle: 'Creează-ți Cana Perfectă'
    }
  };

  const handleNewOrder = () => {
    // Reset all states and go back to the first step
    setCurrentStep(1);
    setSelectedLanguage('en');
    setSelectedMugType('white');
    setDesign({
      text: '',
      image: null,
      textStyle: {
        fontSize: 24,
        fontFamily: 'Arial',
        color: '#000000',
        position: { x: 150, y: 150 }
      },
      imagePosition: { x: 16, y: 16 },
      imageScale: 1
    });
    setOrderData({ 
      quantity: 1, 
      totalPrice: 150,
      mugType: 'white',
      productName: 'Custom Mug'
    });
    setUserInfo({
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      postalCode: '',
      country: '',
      phone: '',
      email: ''
    });
  };

  const updateOrderData = (newData: any) => {
    setOrderData({ ...orderData, ...newData });
  };

  const updateUserInfo = (newInfo: any) => {
    setUserInfo({ ...userInfo, ...newInfo });
  };

  // Wrapper functions to ensure correct type assignment
  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language as Language);
  };

  const handleMugTypeSelect = (type: string) => {
    setSelectedMugType(type as MugType);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <LanguageSelection
            selectedLanguage={selectedLanguage}
            onLanguageSelect={handleLanguageSelect}
            onNext={() => setCurrentStep(2)}
            translations={translations}
          />
        );
      case 2:
        return (
          <MugTypeSelection
            selectedType={selectedMugType}
            onTypeSelect={handleMugTypeSelect}
            onNext={() => setCurrentStep(3)}
            onBack={() => setCurrentStep(1)}
            language={selectedLanguage}
          />
        );
      case 3:
        return (
          <DesignEditor
            design={design}
            onDesignChange={setDesign}
            mugType={selectedMugType}
            onNext={() => setCurrentStep(4)}
            onBack={() => setCurrentStep(2)}
            language={selectedLanguage}
          />
        );
      case 4:
        return (
          <OrderConfirmation
            design={design}
            mugType={selectedMugType}
            orderData={orderData}
            onOrderChange={updateOrderData}
            onNext={() => setCurrentStep(5)}
            onBack={() => setCurrentStep(3)}
            language={selectedLanguage}
          />
        );
      case 5:
        return (
          <UserInformation
            userInfo={userInfo}
            onUserInfoChange={updateUserInfo}
            onNext={() => setCurrentStep(6)}
            onBack={() => setCurrentStep(4)}
            language={selectedLanguage}
          />
        );
      case 6:
        return (
          <PaymentWindow
            orderData={orderData}
            userInfo={userInfo}
            onNext={() => setCurrentStep(7)}
            onBack={() => setCurrentStep(5)}
            language={selectedLanguage}
          />
        );
      case 7:
        return (
   // In your parent component
<OrderComplete
  orderData={orderData}
  userInfo={userInfo}
  language={selectedLanguage}
  onNewOrder={handleNewOrder}
  design={design} // Pass the design
  mugType={selectedMugType} // Pass the mug type
/>
        );
      default:
        return (
          <LanguageSelection
            selectedLanguage={selectedLanguage}
            onLanguageSelect={handleLanguageSelect}
            onNext={() => setCurrentStep(2)}
            translations={translations}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-center text-gray-800" style={{ fontFamily: 'Pacifico, cursive' }}>
            {translations[selectedLanguage].title}
          </h1>
          <p className="text-center text-gray-600 mt-2">
            {translations[selectedLanguage].subtitle}
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            {/* Progress indicator */}
            <div className="flex justify-center mb-8 overflow-x-auto">
              <div className="flex space-x-2 md:space-x-4">
                {[1, 2, 3, 4, 5, 6, 7].map((step) => (
                  <div key={step} className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                        step === currentStep
                          ? 'bg-blue-600 text-white'
                          : step < currentStep
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {step < currentStep ? '✓' : step}
                    </div>
                    <span className="text-xs mt-1 text-gray-500 hidden md:inline">
                      {step === 1 && 'Language'}
                      {step === 2 && 'Mug Type'}
                      {step === 3 && 'Design'}
                      {step === 4 && 'Review'}
                      {step === 5 && 'Details'}
                      {step === 6 && 'Payment'}
                      {step === 7 && 'Complete'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Current step content */}
            <div className="transition-all duration-300">
              {renderStep()}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t mt-8 py-4">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Cup & Crafts. All rights reserved.
        </div>
      </footer>
    </div>
  );
}