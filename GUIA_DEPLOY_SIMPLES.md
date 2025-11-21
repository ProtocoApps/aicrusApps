# 📧 Guia Simples - Deploy da Edge Function

## ⚡ Passo a Passo (5 minutos)

### 1. Acesse o Dashboard do Supabase
👉 https://supabase.com/dashboard/project/ilelryywgokbuazmgbsg/functions

### 2. Criar a Função
- Clique em **"Create a new function"** ou **"New Function"**
- Nome da função: **`send-email`**
- Clique em **"Create function"**

### 3. Colar o Código
- Abra o arquivo: `supabase/functions/send-email/index.ts`
- **Copie TODO o conteúdo** do arquivo
- **Cole** no editor de código do Supabase
- Clique em **"Deploy"** ou **"Save"**

### 4. Configurar a API Key do Resend
- No painel da função, vá em **"Settings"** ou **"Secrets"**
- Clique em **"Add secret"** ou **"New secret"**
- Nome: `RESEND_API_KEY`
- Valor: `re_ZxUXWxB2_3crpjzta8Nd8LTQtSRG2r9c8`
- Clique em **"Save"**

### 5. Testar
- Volte para o seu app
- Tente enviar um email
- Deve funcionar! ✅

---

## 📝 Código para Colar:

O código completo está em: `supabase/functions/send-email/index.ts`

**OU copie direto daqui:**

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY') || 're_ZxUXWxB2_3crpjzta8Nd8LTQtSRG2r9c8';
const RESEND_API_URL = 'https://api.resend.com/emails';

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const { email, totalPrice, config } = await req.json();

    const response = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'onboarding@resend.dev',
        to: email,
        subject: `Seu Orçamento - R$ ${totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #22c55e;">Orçamento de Aplicativo</h2>
            <p>Olá,</p>
            <p>Segue abaixo o orçamento detalhado do seu aplicativo:</p>
            
            <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #111827;">Informações do Projeto</h3>
              <p><strong>Tipo de Aplicativo:</strong> ${config.appType === 'mobile' ? 'App Mobile' : 'Web App'}</p>
              <p><strong>Número de Telas:</strong> ${config.screens === '20+' ? 'Mais de 20' : config.screens} telas</p>
              <p><strong>Complexidade de APIs:</strong> ${config.apis === 'none' ? 'Nenhuma' : config.apis === '1-2' ? 'Básica (1-2 APIs)' : config.apis === '3-5' ? 'Média (3-5 APIs)' : 'Alta (5+ APIs)'}</p>
              <p><strong>Funcionalidades Selecionadas:</strong> ${config.selectedFeatures.length} funcionalidades</p>
            </div>
            
            <div style="background-color: #22c55e; color: white; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
              <h2 style="margin: 0; font-size: 32px;">Valor Total: R$ ${totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
            </div>
            
            <p style="color: #6b7280; font-size: 12px; margin-top: 20px;">
              *Valor aproximado. O preço final pode variar conforme especificações detalhadas.
            </p>
            
            <p>Em caso de dúvidas, entre em contato conosco.</p>
            <p>Atenciosamente,<br><strong>Equipe Aicrus</strong></p>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Erro ao enviar email');
    }

    return new Response(
      JSON.stringify({ success: true }),
      {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        status: 200,
      }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        status: 500,
      }
    );
  }
});
```

---

## ✅ Pronto!

Após fazer o deploy, o sistema funcionará automaticamente!

