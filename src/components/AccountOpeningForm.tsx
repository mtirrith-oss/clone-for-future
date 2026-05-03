import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight, ArrowLeft, Shield } from 'lucide-react';

type Step = 'identity' | 'address' | 'security';

export default function AccountOpeningForm() {
  const [currentStep, setCurrentStep] = useState<Step>('identity');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    zip: '',
    city: '',
    username: '',
    password: '',
  });

  const steps: { id: Step; label: string }[] = [
    { id: 'identity', label: 'Identité' },
    { id: 'address', label: 'Adresse' },
    { id: 'security', label: 'Sécurité' },
  ];

  const handleNext = () => {
    if (currentStep === 'identity') setCurrentStep('address');
    else if (currentStep === 'address') setCurrentStep('security');
  };

  const handlePrev = () => {
    if (currentStep === 'address') setCurrentStep('identity');
    else if (currentStep === 'security') setCurrentStep('address');
  };

  const getStepIndex = (step: Step) => steps.findIndex(s => s.id === step);

  return (
    <div className="bg-white p-8 md:p-12 rounded-2xl border border-bnpp-border shadow-xl max-w-2xl mx-auto">
      {/* Progress Indicator */}
      <div className="flex justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-bnpp-border -translate-y-1/2 z-0" />
        {steps.map((step, idx) => {
          const isActive = getStepIndex(currentStep) >= idx;
          const isCurrent = currentStep === step.id;
          
          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                  isActive ? 'bg-bnpp-green-primary text-white' : 'bg-white border-2 border-bnpp-border text-gray-400'
                }`}
              >
                {getStepIndex(currentStep) > idx ? <Check size={20} /> : idx + 1}
              </div>
              <span className={`absolute top-full mt-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                isActive ? 'text-bnpp-green-primary' : 'text-gray-400'
              }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Form Content */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {currentStep === 'identity' && (
            <motion.div
              key="identity"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-bnpp-text-primary">Commençons par faire connaissance</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-bnpp-text-primary">Prénom</label>
                  <input 
                    type="text" 
                    className="w-full p-3 border-2 border-bnpp-border rounded-lg focus:border-bnpp-green-primary focus:ring-0 outline-none transition-colors"
                    placeholder="Jean"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-bnpp-text-primary">Nom</label>
                  <input 
                    type="text" 
                    className="w-full p-3 border-2 border-bnpp-border rounded-lg focus:border-bnpp-green-primary focus:ring-0 outline-none transition-colors"
                    placeholder="Dupont"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-bnpp-text-primary">Email</label>
                <input 
                  type="email" 
                  className="w-full p-3 border-2 border-bnpp-border rounded-lg focus:border-bnpp-green-primary focus:ring-0 outline-none transition-colors"
                  placeholder="jean.dupont@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-bnpp-text-primary">Téléphone</label>
                <input 
                  type="tel" 
                  className="w-full p-3 border-2 border-bnpp-border rounded-lg focus:border-bnpp-green-primary focus:ring-0 outline-none transition-colors"
                  placeholder="+33 6 12 34 56 78"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </motion.div>
          )}

          {currentStep === 'address' && (
            <motion.div
              key="address"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-bnpp-text-primary">Où habitez-vous ?</h2>
              <div className="space-y-2">
                <label className="text-sm font-medium text-bnpp-text-primary">Adresse</label>
                <input 
                  type="text" 
                  className="w-full p-3 border-2 border-bnpp-border rounded-lg focus:border-bnpp-green-primary focus:ring-0 outline-none transition-colors"
                  placeholder="12 rue de Rivoli"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-bnpp-text-primary">Code postal</label>
                  <input 
                    type="text" 
                    className="w-full p-3 border-2 border-bnpp-border rounded-lg focus:border-bnpp-green-primary focus:ring-0 outline-none transition-colors"
                    placeholder="75001"
                    value={formData.zip}
                    onChange={(e) => setFormData({...formData, zip: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-bnpp-text-primary">Ville</label>
                  <input 
                    type="text" 
                    className="w-full p-3 border-2 border-bnpp-border rounded-lg focus:border-bnpp-green-primary focus:ring-0 outline-none transition-colors"
                    placeholder="Paris"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 'security' && (
            <motion.div
              key="security"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-bnpp-text-primary flex items-center gap-2">
                <Shield className="text-bnpp-green-primary" />
                Sécurisez votre accès
              </h2>
              <div className="space-y-2">
                <label className="text-sm font-medium text-bnpp-text-primary">Nom d'utilisateur</label>
                <input 
                  type="text" 
                  className="w-full p-3 border-2 border-bnpp-border rounded-lg focus:border-bnpp-green-primary focus:ring-0 outline-none transition-colors"
                  placeholder="jdupont88"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-bnpp-text-primary">Mot de passe</label>
                <input 
                  type="password" 
                  className="w-full p-3 border-2 border-bnpp-border rounded-lg focus:border-bnpp-green-primary focus:ring-0 outline-none transition-colors"
                  placeholder="********"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <div className="flex gap-1 h-1 mt-2">
                   <div className="flex-1 bg-bnpp-green-primary rounded-full" />
                   <div className="flex-1 bg-bnpp-green-primary rounded-full" />
                   <div className="flex-1 bg-gray-200 rounded-full" />
                   <div className="flex-1 bg-gray-200 rounded-full" />
                </div>
                <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Force du mot de passe : Moyen</p>
              </div>
              
              <label className="flex items-start gap-3 cursor-pointer group">
                <input type="checkbox" className="mt-1 accent-bnpp-green-primary" />
                <span className="text-xs text-bnpp-text-secondary leading-relaxed">
                  J'accepte que BNP Paribas traite mes données personnelles conformément à la politique de confidentialité pour la gestion de ma demande d'ouverture de compte.
                </span>
              </label>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-8">
        {currentStep !== 'identity' && (
          <button 
            onClick={handlePrev}
            className="btn-secondary flex-1 flex items-center justify-center gap-2"
          >
            <ArrowLeft size={18} />
            Précédent
          </button>
        )}
        <button 
          onClick={currentStep === 'security' ? () => alert('Demande envoyée !') : handleNext}
          className="btn-primary flex-1 flex items-center justify-center gap-2"
        >
          {currentStep === 'security' ? 'Finaliser ma demande' : 'Continuer'}
          {currentStep !== 'security' && <ArrowRight size={18} />}
        </button>
      </div>
    </div>
  );
}
