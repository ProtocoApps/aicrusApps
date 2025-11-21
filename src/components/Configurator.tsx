import React, { useState, useEffect } from 'react';
import { AppConfig, FEATURES, ApiCount } from '../types';
import { saveBudgetToSupabase, verifyCode } from '../services/supabase';
import { sendBudgetEmail } from '../services/emailService';
import { generateBudgetPDF } from '../services/pdfGenerator';

// Função para gerar código aleatório de 6 dígitos
const generateVerificationCode = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

interface ConfiguratorProps {
  config: AppConfig;
  setConfig: React.Dispatch<React.SetStateAction<AppConfig>>;
  totalPrice: number;
  onNext: () => void;
}

const Configurator: React.FC<ConfiguratorProps> = ({
  config,
  setConfig,
  totalPrice,
  onNext,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [inputCode, setInputCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<'email' | 'verify'>('email'); // 'email' ou 'verify'

  const handleOpenModal = () => {
    setShowModal(true);
    setError(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEmail('');
    setInputCode('');
    setVerificationCode('');
    setError(null);
    setStep('email');
  };

  const handleSubmitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Por favor, digite um e-mail válido.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // 1. Gerar código de verificação
      const code = generateVerificationCode();
      setVerificationCode(code);

      // 2. Gerar PDF com código e converter para base64
      const pdfDoc = generateBudgetPDF(config, totalPrice, code);
      const dataUrl = pdfDoc.output('dataurlstring');
      const pdfBase64 = dataUrl.split(',')[1];

      // 3. Salvar no Supabase com código
      await saveBudgetToSupabase({
        email,
        appType: config.appType,
        screens: config.screens,
        apis: config.apis,
        selectedFeatures: config.selectedFeatures,
        totalPrice,
        verificationCode: code,
      });

      // 4. Enviar email com PDF e código
      const emailResult = await sendBudgetEmail(email, totalPrice, config, pdfBase64, code);
      
      if (!emailResult.success) {
        console.error('Erro no resultado do email:', emailResult);
        throw new Error(emailResult.error || 'Erro ao enviar email');
      }

      // Mudar para etapa de verificação
      setIsLoading(false);
      setStep('verify');
    } catch (err: any) {
      console.error('Erro ao processar orçamento:', err);
      setError(err.message || 'Erro ao processar. Tente novamente.');
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode || inputCode.length !== 6) {
      setError('Por favor, digite o código de 6 dígitos.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await verifyCode(email, inputCode);
      
      if (!result.success) {
        throw new Error(result.error || 'Código inválido');
      }

      // Código válido - fechar modal e avançar
      setIsLoading(false);
      handleCloseModal();
      onNext();
    } catch (err: any) {
      console.error('Erro ao verificar código:', err);
      setError(err.message || 'Código inválido. Verifique o código enviado no seu email.');
      setIsLoading(false);
    }
  };
  const toggleFeature = (featureId: string) => {
    setConfig((prev) => ({
      ...prev,
      selectedFeatures: prev.selectedFeatures.includes(featureId)
        ? prev.selectedFeatures.filter((id) => id !== featureId)
        : [...prev.selectedFeatures, featureId],
    }));
  };

  const featuresByCategory = FEATURES.reduce((acc, feature) => {
    if (!acc[feature.category]) {
      acc[feature.category] = [];
    }
    acc[feature.category].push(feature);
    return acc;
  }, {} as Record<string, typeof FEATURES>);

  const getApiLabel = (value: ApiCount) => {
    if (value === 'none') return 'Nenhuma';
    if (value === '1-2') return 'Básica (1-2 APIs)';
    if (value === '3-5') return 'Média (3-5 APIs)';
    return 'Alta (5+ APIs)';
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Configuration */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                Configure seu Aplicativo
              </h1>
              <p className="text-gray-400 text-lg">
                Selecione as funcionalidades e personalize o design para ver o orçamento em tempo real.
              </p>
            </div>

            {/* App Type Selection */}
            <div>
              <h2 className="text-xl font-semibold text-white mb-4">
                Qual tipo de aplicativo você quer desenvolver?
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, appType: 'mobile' }))
                  }
                  className={`p-6 rounded-xl border-[3px] transition-all text-left ${
                    config.appType === 'mobile'
                      ? 'border-green-400 bg-green-500/10'
                      : 'border-green-800/30 bg-black hover:border-green-400'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          config.appType === 'mobile'
                            ? 'border-green-400 bg-green-400'
                            : 'border-green-800/30'
                        }`}
                      >
                        {config.appType === 'mobile' && (
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="text-xl font-semibold">App Mobile</span>
                    </div>
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Aplicativos para iOS e Android, otimizados para performance e experiência do usuário.
                  </p>
                </button>

                <button
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, appType: 'web' }))
                  }
                  className={`p-6 rounded-xl border-[3px] transition-all text-left ${
                    config.appType === 'web'
                      ? 'border-green-400 bg-green-500/10'
                      : 'border-green-800/30 bg-black hover:border-green-400'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          config.appType === 'web'
                            ? 'border-green-400 bg-green-400'
                            : 'border-green-800/30'
                        }`}
                      >
                        {config.appType === 'web' && (
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="text-xl font-semibold">Web App</span>
                    </div>
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.75 17L9 20l-1 1h8l-1-1-1-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Sistemas web acessíveis via navegador, ideais para SaaS e ferramentas administrativas.
                  </p>
                </button>
              </div>
            </div>

            {/* Screen Count */}
            <div>
              <h2 className="text-xl font-semibold text-white mb-4">
                Quantas telas o app terá aproximadamente?
              </h2>
              <div className="flex flex-wrap gap-3">
                {(['5', '10', '20', '20+'] as const).map((count) => (
                  <button
                    key={count}
                    onClick={() =>
                      setConfig((prev) => ({ ...prev, screens: count as AppConfig['screens'] }))
                    }
                    className={`px-6 py-3 rounded-lg font-medium transition-all ${
                      config.screens === count
                        ? 'bg-green-500 text-white border-green-500'
                        : 'bg-black text-gray-300 border-2 border-green-800/30 hover:border-green-400'
                    }`}
                  >
                    {count === '20+' ? 'Mais de 20 Telas' : `${count} Telas`}
                  </button>
                ))}
              </div>
            </div>

            {/* API Complexity */}
            <div>
              <h2 className="text-xl font-semibold text-white mb-4">
                Complexidade de Integrações (APIs)
              </h2>
              <div className="flex flex-wrap gap-3">
                {(['none', '1-2', '3-5', '5+'] as const).map((api) => (
                  <button
                    key={api}
                    onClick={() =>
                      setConfig((prev) => ({ ...prev, apis: api }))
                    }
                    className={`px-6 py-3 rounded-lg font-medium transition-all ${
                      config.apis === api
                        ? 'bg-green-500 text-white border-green-500'
                        : 'bg-black text-gray-300 border-2 border-green-800/30 hover:border-green-400'
                    }`}
                  >
                    {getApiLabel(api)}
                  </button>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-xl font-semibold text-white mb-4">
                Funcionalidades Adicionais (Selecione no mínimo 5)
              </h2>
              <div className="space-y-6">
                {Object.entries(featuresByCategory).map(([category, features]) => (
                  <div key={category}>
                    <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase">
                      {category}
                    </h3>
                    <div className="space-y-2">
                      {features.map((feature) => (
                        <label
                          key={feature.id}
                          className={`flex items-center gap-3 p-4 rounded-lg border-[3px] cursor-pointer transition-all ${
                            config.selectedFeatures.includes(feature.id)
                              ? 'border-green-400 bg-green-500/10'
                              : 'border-green-800/30 bg-black hover:border-green-400'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={config.selectedFeatures.includes(feature.id)}
                            onChange={() => toggleFeature(feature.id)}
                            className="round-checkbox"
                          />
                          <span className="text-white flex-1">{feature.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <SummaryCard config={config} totalPrice={totalPrice} onNext={handleOpenModal} />
            </div>
          </div>
        </div>
      </div>

      {/* Modal Salvar Orçamento */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay escuro */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleCloseModal}
          ></div>
          
          {/* Modal */}
          <div className="relative bg-[#0a1a0f] border-2 border-green-800/30 rounded-xl p-6 w-full max-w-md z-10 shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">
                {step === 'email' ? 'Salvar Orçamento' : 'Verificar Código'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-white hover:text-gray-300 transition-colors text-2xl leading-none font-light w-8 h-8 flex items-center justify-center"
              >
                ×
              </button>
            </div>

            {step === 'email' ? (
              <>
                {/* Texto instrucional */}
                <p className="text-gray-400 text-sm mb-6">
                  Digite seu e-mail para receber este orçamento.
                </p>

                {/* Form */}
                <form onSubmit={handleSubmitEmail} className="space-y-4">
                  {/* Label */}
                  <label className="block text-green-400 text-xs font-semibold uppercase mb-2 tracking-wide">
                    SEU E-MAIL
                  </label>
                  
                  {/* Input */}
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemplo@email.com"
                    autoFocus
                    disabled={isLoading}
                    className="w-full px-4 py-3 bg-gray-900/60 border-2 border-green-400/40 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  />

                  {/* Error Message */}
                  {error && (
                    <div className="p-3 bg-red-500/10 border-2 border-red-500/50 rounded-lg">
                      <p className="text-sm text-red-400 text-center">{error}</p>
                    </div>
                  )}

                  {/* Botões */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      disabled={isLoading}
                      className="flex-1 bg-gray-800/50 border-2 border-green-400/30 text-white font-semibold py-3 px-6 rounded-lg hover:border-green-400/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 bg-green-400 hover:bg-green-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Enviando...
                        </>
                      ) : (
                        <>
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                            />
                          </svg>
                          Enviar
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <>
                {/* Texto instrucional para verificação */}
                <p className="text-gray-400 text-sm mb-6">
                  Abra o PDF anexado no email e localize o código para continuar com o orçamento e realizar o pagamento.
                </p>

                {/* Form de verificação */}
                <form onSubmit={handleVerifyCode} className="space-y-4">
                  {/* Label */}
                  <label className="block text-green-400 text-xs font-semibold uppercase mb-2 tracking-wide">
                    CÓDIGO DE VERIFICAÇÃO
                  </label>
                  
                  {/* Input */}
                  <input
                    type="text"
                    value={inputCode}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setInputCode(value);
                      if (error) setError(null);
                    }}
                    placeholder="000000"
                    autoFocus
                    disabled={isLoading}
                    maxLength={6}
                    className="w-full px-4 py-3 bg-gray-900/60 border-2 border-green-400/40 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-green-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-center text-2xl tracking-widest font-mono"
                  />

                  {/* Error Message */}
                  {error && (
                    <div className="p-3 bg-red-500/10 border-2 border-red-500/50 rounded-lg">
                      <p className="text-sm text-red-400 text-center">{error}</p>
                    </div>
                  )}

                  {/* Botões */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setStep('email');
                        setInputCode('');
                        setError(null);
                      }}
                      disabled={isLoading}
                      className="flex-1 bg-gray-800/50 border-2 border-green-400/30 text-white font-semibold py-3 px-6 rounded-lg hover:border-green-400/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Voltar
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading || inputCode.length !== 6}
                      className="flex-1 bg-green-400 hover:bg-green-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Verificando...
                        </>
                      ) : (
                        <>
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          Verificar
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Summary Card Component
interface SummaryCardProps {
  config: AppConfig;
  totalPrice: number;
  onNext: () => void;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ config, totalPrice, onNext }) => {
  const [showWarning, setShowWarning] = useState(false);

  const getApiLabel = (value: ApiCount) => {
    if (value === 'none') return 'Nenhuma';
    if (value === '1-2') return 'Básica (1-2 APIs)';
    if (value === '3-5') return 'Média (3-5 APIs)';
    return 'Alta (5+ APIs)';
  };

  const minFeatures = 5;
  const selectedCount = config.selectedFeatures.length;
  const isEnabled = selectedCount >= minFeatures;

  // Esconder aviso quando selecionar funcionalidades suficientes
  useEffect(() => {
    if (isEnabled) {
      setShowWarning(false);
    }
  }, [isEnabled]);

  const handleNext = () => {
    if (!isEnabled) {
      setShowWarning(true);
      return;
    }
    onNext();
  };

  return (
    <div className="bg-black rounded-xl p-6 border-[3px] border-green-800/30">
      <h2 className="text-xl font-bold text-white mb-6">Resumo Estimado</h2>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-300">
          <span>Tipo:</span>
          <span className="text-white font-semibold">
            {config.appType === 'mobile' ? 'App Mobile' : 'Web App'}
          </span>
        </div>
        <div className="flex justify-between text-gray-300">
          <span>Telas:</span>
          <span className="text-white font-semibold">{config.screens}</span>
        </div>
        <div className="flex justify-between text-gray-300">
          <span>APIs:</span>
          <span className="text-white font-semibold">{getApiLabel(config.apis)}</span>
        </div>
        <div className="flex justify-between text-gray-300">
          <span>Funcionalidades:</span>
          <span className="text-white font-semibold">
            {config.selectedFeatures.length} selecionadas
          </span>
        </div>
      </div>

      <div className="border-t-2 border-green-800/30 pt-6 mb-6">
        <div className="text-sm text-gray-400 mb-2">Investimento Estimado</div>
        <div className="text-4xl font-bold text-green-500 mb-2 blur-md select-none" style={{ textShadow: '0 0 12px rgba(34, 197, 94, 0.5)', userSelect: 'none' }}>
          R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </div>
        <p className="text-xs text-gray-500">
          *Valor aproximado. O preço final pode variar conforme especificações detalhadas.
        </p>
      </div>

      {showWarning && (
        <div className="mb-4 p-3 bg-yellow-500/10 border-2 border-yellow-500/50 rounded-lg">
          <p className="text-sm text-yellow-400 text-center">
            Você precisa selecionar pelo menos 5 funcionalidades para continuar.
          </p>
        </div>
      )}

      <button
        onClick={handleNext}
        className={`w-full font-semibold py-3 px-6 rounded-lg transition-all ${
          isEnabled
            ? 'bg-green-500 hover:bg-green-600 text-white cursor-pointer'
            : 'bg-gray-700 text-gray-500 cursor-not-allowed opacity-60'
        }`}
      >
        Continuar
      </button>
    </div>
  );
};

export default Configurator;

