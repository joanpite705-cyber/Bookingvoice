import React, { useState } from 'react';
import InvoicePage from './components/InvoicePage';
import StripeCheckoutPage from './components/StripeCheckoutPage';
import ThreeDSecurePage from './components/ThreeDSecurePage';
import FailurePage from './components/FailurePage';
import { PaymentStep, CardPreset, CheckoutDetails, InvoiceData } from './types';
import { HelpCircle, ChevronRight, Lock, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [step, setStep] = useState<PaymentStep>('invoice');
  const [selectedPreset, setSelectedPreset] = useState<CardPreset | null>(null);
  const [checkoutDetails, setCheckoutDetails] = useState<CheckoutDetails | null>(null);
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null);
  
  // Custom metadata prefilled email
  const userEmail = 'muokltd@gmail.com';

  // Navigation handlers
  const handleProceedToCheckout = (data: InvoiceData) => {
    setInvoiceData(data);
    setStep('checkout');
  };

  const handleCheckoutSubmit = (details: CheckoutDetails, preset: CardPreset | null) => {
    setCheckoutDetails(details);
    setSelectedPreset(preset);
    setStep('3ds');
  };

  const handleVerificationSubmit = (otpCode: string) => {
    setStep('failed');
  };

  const handleBackToCheckout = () => {
    setStep('checkout');
  };

  const handleRestartFlow = () => {
    setSelectedPreset(null);
    setCheckoutDetails(null);
    setStep('invoice');
  };

  return (
    <div id="app-viewport-root" className="min-h-screen bg-slate-50 flex flex-col justify-between">
      
      {/* Simulation Stepper Header */}
      <div className="bg-white border-b border-slate-200 py-3 px-4 shadow-sm select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 rounded-md bg-rose-50 text-rose-700 text-xs font-bold font-mono tracking-wider animate-pulse">
              STAGES
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Checkout Decline Testing Flow
            </span>
          </div>

          {/* Connected step bubbles */}
          <div className="flex items-center gap-1.5 md:gap-3 text-xs font-medium">
            <div className={`flex items-center gap-1 ${step === 'invoice' ? 'text-slate-900 font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'invoice' ? 'bg-slate-900 text-white' : 'bg-slate-200'}`}>1</span>
              <span>Invoice</span>
            </div>
            
            <ChevronRight className="w-3 h-3 text-slate-350" />
            
            <div className={`flex items-center gap-1 ${step === 'checkout' ? 'text-slate-900 font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'checkout' ? 'bg-slate-900 text-white' : 'bg-slate-200'}`}>2</span>
              <span>Checkout</span>
            </div>
            
            <ChevronRight className="w-3 h-3 text-slate-350" />
            
            <div className={`flex items-center gap-1 ${step === '3ds' ? 'text-slate-900 font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === '3ds' ? 'bg-slate-900 text-white' : 'bg-slate-200'}`}>3</span>
              <span>Authorization</span>
            </div>
            
            <ChevronRight className="w-3 h-3 text-slate-350" />
            
            <div className={`flex items-center gap-1 ${step === 'failed' ? 'text-rose-600 font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'failed' ? 'bg-rose-600 text-white' : 'bg-slate-200'}`}>4</span>
              <span>Decline</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary routing layer */}
      <main id="main-content-flow" className="flex-grow flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {step === 'invoice' && (
            <motion.div
              key="invoice"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <InvoicePage 
                onProceed={handleProceedToCheckout} 
                userEmail={userEmail} 
              />
            </motion.div>
          )}

          {step === 'checkout' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <StripeCheckoutPage
                onBack={handleRestartFlow}
                onSubmit={handleCheckoutSubmit}
                invoiceData={invoiceData}
              />
            </motion.div>
          )}

          {step === '3ds' && (
            <motion.div
              key="3ds"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <ThreeDSecurePage
                cardPreset={selectedPreset}
                checkoutDetails={checkoutDetails}
                invoiceData={invoiceData}
                onCancel={handleBackToCheckout}
                onSubmitVerification={handleVerificationSubmit}
              />
            </motion.div>
          )}

          {step === 'failed' && (
            <motion.div
              key="failed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <FailurePage
                cardPreset={selectedPreset}
                checkoutDetails={checkoutDetails}
                invoiceData={invoiceData}
                onTryAgain={handleBackToCheckout}
                onRestart={handleRestartFlow}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating global credits footer */}
      <footer className="bg-white border-t border-slate-200 py-4 px-6 text-center text-xs text-slate-400 select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© 2026 Stripe Sandbox. All rights reserved.</p>
          <div className="flex gap-4 items-center">
            <span className="flex items-center gap-1.5 font-medium text-slate-500">
              <Lock className="w-3.5 h-3.5 text-emerald-500" />
              100% Mock Environment
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
