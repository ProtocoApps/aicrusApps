#!/bin/bash

# Script para iniciar o projeto Aicrus Apps

echo "🚀 Iniciando projeto Aicrus Apps..."
echo ""

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado!"
    echo ""
    echo "Por favor, instale o Node.js primeiro:"
    echo "1. Acesse: https://nodejs.org/"
    echo "2. Baixe a versão LTS"
    echo "3. Instale o arquivo .pkg baixado"
    echo ""
    echo "Ou instale via Homebrew:"
    echo "  brew install node"
    echo ""
    exit 1
fi

echo "✅ Node.js encontrado: $(node --version)"
echo "✅ npm encontrado: $(npm --version)"
echo ""

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
    echo ""
fi

echo "🎨 Iniciando servidor de desenvolvimento..."
echo "📱 O projeto abrirá em: http://localhost:5173"
echo ""

npm run dev

