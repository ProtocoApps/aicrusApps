# Aicrus Apps - Configurador de Aplicativos

Sistema de configuração e orçamento de aplicativos mobile e web com cálculo de preços em tempo real.

## 🚀 Tecnologias

- **React 18** com TypeScript
- **Vite** para build e desenvolvimento
- **Tailwind CSS** para estilização
- Design dark mode com acentos verdes

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 🎨 Funcionalidades

### 1. **Configuração (Configurator)**
- Seleção de tipo de app (Mobile ou Web)
- Configuração de número de telas (5, 10, 20, 20+)
- Seleção de complexidade de APIs (Nenhuma, Básica, Média, Alta)
- Seleção de funcionalidades adicionais agrupadas por categoria:
  - Autenticação
  - Chat/Comunicação
  - Notificações
  - Funcionalidades de Localização

### 2. **Resumo (Summary)**
- Visualização detalhada da configuração
- Detalhamento de preços
- Lista de funcionalidades selecionadas

### 3. **Contato (ContactForm)**
- Formulário de informações de contato
- Validação de campos obrigatórios

### 4. **Pagamento (Payment)**
- Opções de pagamento (Cartão, PIX, Boleto)
- Formulário de dados do cartão (simulado)

## 💰 Cálculo de Preços

- **Base:** R$ 5.000 (Mobile) ou R$ 4.000 (Web)
- **Telas:**
  - 5 telas: +R$ 1.000
  - 10 telas: +R$ 2.500
  - 20 telas: +R$ 5.000
  - 20+ telas: +R$ 8.000
- **APIs:**
  - Nenhuma: R$ 0
  - Básica (1-2): +R$ 1.500
  - Média (3-5): +R$ 3.000
  - Alta (5+): +R$ 6.000
- **Funcionalidades:** Preços individuais por feature

## 📁 Estrutura de Arquivos

```
src/
├── types.ts                 # Tipos TypeScript e constantes
├── App.tsx                  # Componente principal
├── main.tsx                 # Ponto de entrada
├── index.css                # Estilos globais (Tailwind)
└── components/
    ├── Configurator.tsx     # Tela de configuração
    ├── Summary.tsx          # Tela de resumo
    ├── ContactForm.tsx      # Formulário de contato
    └── Payment.tsx          # Tela de pagamento
```

## 🎯 Próximos Passos

- Integração com API real para envio de orçamentos
- Sistema de autenticação
- Dashboard administrativo
- Histórico de orçamentos

