import React, { useState, useEffect } from 'react';

interface ContactFormProps {
  totalPrice: number;
  formData: {
    name: string;
    email: string;
    phone: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<{
    name: string;
    email: string;
    phone: string;
  }>>;
  onNext: () => void;
  onBack: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ totalPrice, formData, setFormData, onNext, onBack }) => {
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const downPayment = totalPrice * 0.5;

  const [validationError, setValidationError] = useState<string | null>(null);

  // Scroll para o topo quando o componente é montado
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const formatPhone = (value: string) => {
    // Remove tudo que não é número
    const numbers = value.replace(/\D/g, '');
    
    // Limita a 11 dígitos (com DDD)
    const limitedNumbers = numbers.slice(0, 11);
    
    // Aplica a formatação
    if (limitedNumbers.length <= 10) {
      // Formato: (XX) XXXX-XXXX
      return limitedNumbers
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{4})(\d)/, '$1-$2');
    } else {
      // Formato: (XX) XXXXX-XXXX (celular com 9 dígitos)
      return limitedNumbers
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Formatar telefone se for o campo phone
    if (name === 'phone') {
      const formatted = formatPhone(value);
      setFormData({ ...formData, [name]: formatted });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    
    // Limpar erro de validação quando o usuário começar a digitar
    if (validationError) {
      setValidationError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação
    if (!formData.name.trim()) {
      setValidationError('Por favor, preencha seu nome completo.');
      return;
    }
    
    if (!formData.email.trim()) {
      setValidationError('Por favor, preencha seu e-mail.');
      return;
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setValidationError('Por favor, digite um e-mail válido.');
      return;
    }
    
    // Se tudo estiver ok, limpar erro e avançar
    setValidationError(null);
    onNext();
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-black animate-in slide-in-from-right duration-500">
      <div className="flex h-full grow flex-col">
        <div className="px-4 md:px-20 lg:px-40 flex flex-1 justify-center py-10 md:py-20">
          <div className="flex flex-col max-w-[960px] flex-1">
            
            {/* Back Button */}
            <button onClick={onBack} className="self-start mb-8 flex items-center gap-2 text-gray-500 hover:text-green-400 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Voltar ao orçamento</span>
            </button>

            <div className="flex flex-wrap justify-between gap-4 mb-8 text-center md:text-left">
              <div className="flex w-full flex-col gap-3">
                <p className="text-white text-4xl md:text-5xl font-bold leading-tight tracking-tighter">
                  Gostou do seu orçamento?
                </p>
                <p className="text-gray-400 text-lg font-normal leading-normal">
                  Falta pouco para começarmos a desenvolver seu app. Preencha seus dados para avançar.
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex flex-col md:flex-row gap-8 md:gap-12">
                
                {/* Form Section */}
                <div className="w-full md:w-1/2">
                  <h2 className="text-white text-[22px] font-bold leading-tight tracking-tight pb-6">
                    Seus dados para contato
                  </h2>
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-gray-300" htmlFor="name">
                        Nome completo
                      </label>
                      <input
                        required
                        className="h-12 rounded-lg border-2 border-green-800/30 bg-black focus:outline-none focus:border-green-500 text-white px-4 transition-colors hover:border-green-800/50"
                        id="name"
                        name="name"
                        placeholder="Seu nome completo"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-gray-300" htmlFor="email">
                        E-mail
                      </label>
                      <input
                        required
                        className="h-12 rounded-lg border-2 border-green-800/30 bg-black focus:outline-none focus:border-green-500 text-white px-4 transition-colors hover:border-green-800/50"
                        id="email"
                        name="email"
                        placeholder="seuemail@exemplo.com"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-gray-300" htmlFor="phone">
                        Telefone / WhatsApp
                      </label>
                      <input
                        className="h-12 rounded-lg border-2 border-green-800/30 bg-black focus:outline-none focus:border-green-500 text-white px-4 transition-colors hover:border-green-800/50"
                        id="phone"
                        name="phone"
                        placeholder="(XX) XXXXX-XXXX"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    
                    {validationError && (
                      <div className="p-3 bg-red-500/10 border-2 border-red-500/50 rounded-lg">
                        <p className="text-sm text-red-400 text-center">
                          {validationError}
                        </p>
                      </div>
                    )}
                  </form>
                </div>

                {/* Próximos Passos Card */}
                <div className="w-full md:w-1/2 flex flex-col">
                  <h2 className="text-white text-[22px] font-bold leading-tight tracking-tight pb-6">
                    Próximos passos
                  </h2>
                  <div className="flex flex-col items-stretch justify-start rounded-2xl shadow-xl bg-black p-8 h-full border-2 border-green-800/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    
                    <div className="flex flex-col gap-6 flex-grow relative z-10">
                      {/* Valor Total */}
                      <div>
                        <p className="text-gray-400 text-sm font-medium mb-1">Valor total do projeto:</p>
                        <p className="text-white text-3xl font-bold leading-tight tracking-tight">
                          {formatCurrency(totalPrice)}
                        </p>
                      </div>

                      {/* Sinal 50% */}
                      <div className="p-4 rounded-xl bg-black border-2 border-green-800/20">
                        <p className="text-gray-400 text-sm font-medium mb-1">Sinal para início do desenvolvimento (50%):</p>
                        <p className="text-green-500 text-4xl font-bold leading-tight tracking-tight">
                          {formatCurrency(downPayment)}
                        </p>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                          <span className="text-green-500 font-bold text-sm">1</span>
                        </div>
                        <div>
                          <p className="text-white font-semibold mb-1">Preencha seus dados</p>
                          <p className="text-gray-400 text-sm leading-relaxed">
                            Complete o formulário ao lado com suas informações de contato.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                          <span className="text-green-500 font-bold text-sm">2</span>
                        </div>
                        <div>
                          <p className="text-white font-semibold mb-1">Análise do projeto</p>
                          <p className="text-gray-400 text-sm leading-relaxed">
                            Nossa equipe irá analisar seu orçamento e entrar em contato em até 24h.
                          </p>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleSubmit}
                      type="submit"
                      className="flex w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-lg h-14 px-5 bg-green-500 text-white text-base font-bold leading-normal hover:bg-green-600 transition-all mt-8 shadow-lg shadow-green-500/20"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      <span>Pagar 50% e Iniciar Projeto</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 p-4 mt-12">
              <a className="flex items-center gap-2 text-gray-500 hover:text-green-400 transition-colors text-sm font-medium" href="#">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>Falar com um especialista</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 p-6 mt-8 border-t border-green-800/20">
              <div className="flex items-center gap-2 text-gray-400">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-sm">Pagamento Seguro</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                <span className="text-sm">Garantia de Satisfação</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-sm">Ambiente Criptografado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
