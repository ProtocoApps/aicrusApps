# 📦 Guia de Instalação Rápida

## Passo 1: Instalar Node.js

### Opção A: Download Direto (Recomendado)
1. Acesse: **https://nodejs.org/**
2. Baixe a versão **LTS** (Long Term Support)
3. Execute o arquivo `.pkg` baixado
4. Siga o assistente de instalação
5. Reinicie o terminal após a instalação

### Opção B: Via Homebrew (se tiver instalado)
```bash
brew install node
```

## Passo 2: Verificar Instalação

Abra um novo terminal e execute:
```bash
node --version
npm --version
```

Você deve ver as versões instaladas (exemplo: v20.10.0)

## Passo 3: Rodar o Projeto

### Método 1: Usando o script automático
```bash
cd /Users/joshmorales/AicrusApps
./start.sh
```

### Método 2: Manual
```bash
cd /Users/joshmorales/AicrusApps
npm install
npm run dev
```

## Passo 4: Acessar no Navegador

Após executar `npm run dev`, você verá algo como:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**Abra http://localhost:5173/ no seu navegador!** 🌐

---

## 🆘 Problemas?

### "command not found: node"
- Node.js não está instalado ou não está no PATH
- Instale seguindo o Passo 1
- Reinicie o terminal após instalar

### "npm ERR!"
- Tente limpar o cache: `npm cache clean --force`
- Delete a pasta `node_modules` e rode `npm install` novamente

### Porta 5173 já em uso
- Feche outros projetos que estejam usando a mesma porta
- Ou edite `vite.config.ts` para usar outra porta

