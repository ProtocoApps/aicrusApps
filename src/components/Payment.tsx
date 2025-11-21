import React, { useState, useEffect } from 'react';
import { createStripeCheckout } from '../services/stripeService';

interface PaymentProps {
  totalPrice: number;
  email?: string;
  onBack: () => void;
}

const Payment: React.FC<PaymentProps> = ({ totalPrice, email, onBack }) => {
  const [method, setMethod] = useState<'pix' | 'stripe'>('pix');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const downPayment = totalPrice * 0.5;

  // Scroll para o topo quando o componente é montado
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const handleStripePayment = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await createStripeCheckout(downPayment, email);
      
      if (!result.success) {
        throw new Error(result.error || 'Erro ao processar pagamento');
      }

      // O redirecionamento acontece automaticamente no stripeService
    } catch (err: any) {
      console.error('Erro ao processar pagamento Stripe:', err);
      setError(err.message || 'Erro ao processar pagamento. Tente novamente.');
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-black text-white animate-in fade-in duration-700">
      <div className="flex h-full grow flex-col">
        <main className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            
            {/* Back Button */}
            <button onClick={onBack} className="self-start mb-8 flex items-center gap-2 text-gray-500 hover:text-green-400 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Voltar aos seus dados</span>
            </button>

            <div className="mt-6 flex flex-wrap justify-between gap-4 items-end">
              <div className="flex min-w-72 flex-col gap-2">
                <p className="text-white text-4xl font-bold leading-tight tracking-tight">Finalizar Pagamento</p>
                <p className="text-gray-400 text-base font-normal leading-normal flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Transação segura e criptografada
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-10">
              
              {/* Left Column: App Summary Card */}
              <div className="lg:col-span-1">
                <h2 className="text-white text-xl font-bold pb-4">Resumo do seu App</h2>
                <div className="p-5 bg-black rounded-xl border-2 border-green-800/30 shadow-lg">
                  <div className="flex flex-col items-stretch justify-start">
                    {/* Ícone do App */}
                    <div className="w-full flex items-center justify-center py-8 bg-green-500/10 rounded-lg border-2 border-green-800/30 mb-4">
                      <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex w-full grow flex-col items-stretch justify-center gap-3">
                      <p className="text-white text-xl font-bold">Seu App Personalizado</p>
                      <div className="flex flex-col gap-2">
                        <p className="text-gray-400 text-sm font-normal leading-relaxed">
                          Recursos: App Mobile, 10 Telas, Autenticação, Banco de Dados...
                        </p>
                        <div className="h-px bg-white/10 my-2"></div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Total</span>
                          <span className="text-white text-base font-bold">{formatCurrency(totalPrice)}</span>
                        </div>
                        <div className="flex justify-between items-center text-green-500">
                          <span className="font-medium">A Pagar Agora (50%)</span>
                          <span className="text-xl font-bold">{formatCurrency(downPayment)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Payment Methods */}
              <div className="lg:col-span-2">
                <h2 className="text-white text-xl font-bold pb-4">Escolha como pagar</h2>
                <div className="bg-black rounded-xl border-2 border-green-800/30 p-6 lg:p-8">
                  
                  {/* Tabs */}
                  <div className="flex border-b border-white/10 mb-8">
                    <button 
                      onClick={() => setMethod('pix')}
                      className={`flex-1 text-center py-4 text-sm font-medium border-b-2 transition-colors ${
                        method === 'pix' 
                          ? 'border-green-500 text-green-500' 
                          : 'border-transparent text-gray-400 hover:text-white'
                      }`}
                    >
                      Pix (Instantâneo)
                    </button>
                    <button 
                      onClick={() => setMethod('stripe')}
                      className={`flex-1 text-center py-4 text-sm font-medium border-b-2 transition-colors ${
                        method === 'stripe' 
                          ? 'border-green-500 text-green-500' 
                          : 'border-transparent text-gray-400 hover:text-white'
                      }`}
                    >
                      Cartão de Crédito
                    </button>
                  </div>

                  {/* Pix Content */}
                  {method === 'pix' && (
                    <div className="flex flex-col md:flex-row items-center gap-8 animate-in fade-in slide-in-from-bottom-2">
                      <div className="w-full max-w-[220px] md:max-w-[250px] flex-shrink-0">
                        <div className="rounded-xl w-full aspect-square bg-white p-3 shadow-inner">
                          <img 
                            src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=00020101021226870014br.gov.bcb.pix2565pix-qr-id-mock-12345678905204000053039865802BR5925Aicrus Apps Technology6009Sao Paulo62070503***63041234" 
                            alt="QR Code Pix" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                      <div className="flex-1 text-center md:text-left space-y-3">
                        <p className="text-xl font-semibold text-white">Pague com Pix</p>
                        <div className="space-y-1 text-gray-400 text-sm">
                          <p>1. Abra o app do seu banco e escolha a opção Pix.</p>
                          <p>2. Escaneie o código QR ou copie o código abaixo.</p>
                          <p>3. Confirme o pagamento e pronto!</p>
                        </div>
                        <div className="pt-4">
                          <button className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-green-500/10 border-2 border-green-500/20 px-6 py-3 text-sm font-semibold text-green-500 transition-colors hover:bg-green-500/20 active:scale-95">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            Copiar Código Pix
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Stripe Content */}
                  {method === 'stripe' && (
                    <div className="flex flex-col items-center justify-center py-12 gap-4 animate-in fade-in slide-in-from-bottom-2">
                      <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      <p className="text-white text-xl font-semibold">Pague com Cartão de Crédito</p>
                      <p className="text-gray-400 text-sm text-center max-w-md">
                        Você será redirecionado para uma página segura do Stripe para finalizar o pagamento.
                      </p>
                      <div className="mt-4 p-4 bg-green-500/10 border-2 border-green-500/30 rounded-lg">
                        <p className="text-gray-400 text-sm mb-1">Valor a pagar:</p>
                        <p className="text-green-500 text-2xl font-bold">{formatCurrency(downPayment)}</p>
                      </div>
                    </div>
                  )}

                  <div className="mt-10 border-t border-white/10 pt-8">
                    {error && (
                      <div className="mb-4 p-3 bg-red-500/10 border-2 border-red-500/50 rounded-lg">
                        <p className="text-sm text-red-400 text-center">{error}</p>
                      </div>
                    )}
                    <button 
                      onClick={method === 'stripe' ? handleStripePayment : undefined}
                      disabled={isLoading}
                      className="w-full flex items-center justify-center rounded-xl bg-green-500 px-6 py-4 text-lg font-bold text-white transition-transform hover:scale-[1.01] active:scale-[0.98] shadow-xl shadow-green-500/20 hover:shadow-green-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processando...
                        </>
                      ) : (
                        method === 'pix' ? 'Já realizei o pagamento' : 'Pagar com Cartão'
                      )}
                    </button>
                    <div className="mt-6 flex justify-center items-center gap-3 opacity-60 grayscale hover:grayscale-0 transition-all">
                      <p className="text-xs text-gray-500">Pagamento seguro via</p>
                      <div className="flex gap-2">
                        <span className="text-xs font-bold text-white bg-white/10 px-2 py-1 rounded">PIX</span>
                        <span className="text-xs font-bold text-white bg-white/10 px-2 py-1 rounded">STRIPE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <footer className="w-full border-t border-green-800/20 mt-auto py-8 bg-black/30">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex flex-wrap justify-center items-center gap-6 mb-4">
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Política de Privacidade</a>
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Termos de Serviço</a>
              <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Suporte</a>
            </div>
            <p className="text-sm text-gray-600">© 2024 aicrusApps. Todos os direitos reservados.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Payment;
