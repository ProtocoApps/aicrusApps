import React, { useState, useMemo } from 'react';
import Configurator from './components/Configurator';
import ContactForm from './components/ContactForm';
import Payment from './components/Payment';
import { AppConfig, FEATURES, Step } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('config');
  
  const [config, setConfig] = useState<AppConfig>({
    appType: 'mobile',
    screens: '10',
    apis: 'none',
    selectedFeatures: [],
  });

  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  // Calculate total price dynamically
  const totalPrice = useMemo(() => {
    let total = 0;

    // Base Price
    total += config.appType === 'mobile' ? 5000 : 4000;

    // Screen Multiplier
    if (config.screens === '5') total += 1000;
    else if (config.screens === '10') total += 2500;
    else if (config.screens === '20') total += 5000;
    else total += 8000;

    // API Pricing
    if (config.apis === 'none') total += 0;
    else if (config.apis === '1-2') total += 1500;
    else if (config.apis === '3-5') total += 3000;
    else total += 6000;

    // Selected Features
    config.selectedFeatures.forEach((id) => {
      const feature = FEATURES.find((f) => f.id === id);
      if (feature) total += feature.price;
    });

    return total;
  }, [config]);

  return (
    <div className="min-h-screen bg-black">
      {step === 'config' && (
        <Configurator
          config={config}
          setConfig={setConfig}
          totalPrice={totalPrice}
          onNext={() => setStep('contact')}
        />
      )}
      {step === 'contact' && (
        <ContactForm
          totalPrice={totalPrice}
          formData={contactData}
          setFormData={setContactData}
          onNext={() => setStep('payment')}
          onBack={() => setStep('config')}
        />
      )}
      {step === 'payment' && (
        <Payment
          totalPrice={totalPrice}
          email={contactData.email}
          onBack={() => setStep('contact')}
        />
      )}
    </div>
  );
};

export default App;

