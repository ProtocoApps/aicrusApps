import React from 'react';
import { AppConfig, FEATURES } from '../types';

interface SummaryProps {
  config: AppConfig;
  totalPrice: number;
  onNext: () => void;
  onBack: () => void;
}

const Summary: React.FC<SummaryProps> = ({
  config,
  totalPrice,
  onNext,
  onBack,
}) => {
  const selectedFeatures = FEATURES.filter((f) =>
    config.selectedFeatures.includes(f.id)
  );

  const getApiLabel = (value: AppConfig['apis']) => {
    if (value === 'none') return 'Nenhuma';
    if (value === '1-2') return 'Básica (1-2 APIs)';
    if (value === '3-5') return 'Média (3-5 APIs)';
    return 'Alta (5+ APIs)';
  };

  const getBasePrice = () => {
    return config.appType === 'mobile' ? 5000 : 4000;
  };

  const getScreenPrice = () => {
    if (config.screens === '5') return 1000;
    if (config.screens === '10') return 2500;
    if (config.screens === '20') return 5000;
    return 8000;
  };

  const getApiPrice = () => {
    if (config.apis === 'none') return 0;
    if (config.apis === '1-2') return 1500;
    if (config.apis === '3-5') return 3000;
    return 6000;
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8">
          Resumo do Pedido
        </h1>

        <div className="bg-black rounded-lg p-6 mb-6 border-[3px] border-green-800/30">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Configuração
          </h2>
          <div className="space-y-3 text-gray-300">
            <div className="flex justify-between">
              <span>Tipo de App:</span>
              <span className="text-white font-semibold">
                {config.appType === 'mobile' ? 'App Mobile' : 'Web App'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Número de Telas:</span>
              <span className="text-white font-semibold">
                {config.screens === '20+' ? 'Mais de 20' : `${config.screens} Telas`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Número de APIs:</span>
              <span className="text-white font-semibold">
                {getApiLabel(config.apis)}
              </span>
            </div>
          </div>
        </div>

        {selectedFeatures.length > 0 && (
          <div className="bg-black rounded-lg p-6 mb-6 border-[3px] border-green-800/30">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Funcionalidades Selecionadas
            </h2>
            <div className="space-y-2">
              {selectedFeatures.map((feature) => (
                <div
                  key={feature.id}
                  className="flex justify-between text-gray-300"
                >
                  <span>{feature.name}</span>
                  <span className="text-white font-semibold">
                    R$ {feature.price.toLocaleString('pt-BR')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-black rounded-lg p-6 mb-6 border-[3px] border-green-800/30">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Detalhamento de Preços
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between text-gray-300">
              <span>Base ({config.appType === 'mobile' ? 'Mobile' : 'Web'}):</span>
              <span className="text-white">
                R$ {getBasePrice().toLocaleString('pt-BR')}
              </span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Telas ({config.screens}):</span>
              <span className="text-white">
                R$ {getScreenPrice().toLocaleString('pt-BR')}
              </span>
            </div>
            {config.apis !== 'none' && (
              <div className="flex justify-between text-gray-300">
                <span>APIs ({getApiLabel(config.apis)}):</span>
                <span className="text-white">
                  R$ {getApiPrice().toLocaleString('pt-BR')}
                </span>
              </div>
            )}
            {selectedFeatures.length > 0 && (
              <div className="flex justify-between text-gray-300">
                <span>Funcionalidades:</span>
                <span className="text-white">
                  R${' '}
                  {selectedFeatures
                    .reduce((sum, f) => sum + f.price, 0)
                    .toLocaleString('pt-BR')}
                </span>
              </div>
            )}
            <div className="border-t-2 border-green-800/30 pt-3 mt-3">
              <div className="flex justify-between text-xl font-bold text-white">
                <span>Total:</span>
                <span className="text-green-500 blur-md select-none" style={{ textShadow: '0 0 12px rgba(34, 197, 94, 0.5)', userSelect: 'none' }}>
                  R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="flex-1 bg-black border-2 border-green-800/30 text-white px-8 py-3 rounded-lg font-semibold hover:border-green-400 transition-colors"
          >
            Voltar
          </button>
          <button
            onClick={onNext}
            className="flex-1 bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Summary;

