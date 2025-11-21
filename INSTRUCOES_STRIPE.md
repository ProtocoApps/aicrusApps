# Instruções para Configurar Stripe

## 1. Criar Edge Function no Supabase

1. Acesse: https://supabase.com/dashboard/project/ilelryywgokbuazmgbsg/functions
2. Clique em "Deploy a new function"
3. Nome da função: `create-stripe-checkout`
4. Cole o código do arquivo `supabase/functions/create-stripe-checkout/index.ts`
5. Clique em "Deploy"

## 2. Adicionar Chave Secreta do Stripe

1. No Supabase Dashboard, vá em: **Settings** > **Edge Functions** > **Secrets**
2. Clique em "Add a new secret"
3. Nome: `STRIPE_SECRET_KEY`
4. Valor: Sua chave secreta do Stripe (começa com `sk_`)
5. Clique em "Save"

**Onde encontrar sua chave do Stripe:**
- Acesse: https://dashboard.stripe.com/apikeys
- Copie a **Secret key** (não a Publishable key)

## 3. Código da Edge Function

Cole este código na função `create-stripe-checkout`:

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const STRIPE_SECRET_KEY = Deno.env.get('STRIPE_SECRET_KEY');
const STRIPE_API_URL = 'https://api.stripe.com/v1/checkout/sessions';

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
    if (!STRIPE_SECRET_KEY) {
      throw new Error('STRIPE_SECRET_KEY não configurada');
    }

    const { amount, email, successUrl, cancelUrl } = await req.json();

    // Converter valor de reais para centavos (Stripe usa centavos)
    const amountInCents = Math.round(amount * 100);

    // Criar sessão de checkout no Stripe
    const formData = new URLSearchParams();
    formData.append('payment_method_types[]', 'card');
    formData.append('line_items[0][price_data][currency]', 'brl');
    formData.append('line_items[0][price_data][product_data][name]', 'Orçamento Aicrus - Sinal (50%)');
    formData.append('line_items[0][price_data][unit_amount]', amountInCents.toString());
    formData.append('line_items[0][quantity]', '1');
    formData.append('mode', 'payment');
    formData.append('success_url', successUrl);
    formData.append('cancel_url', cancelUrl);
    if (email) {
      formData.append('customer_email', email);
    }

    const response = await fetch(STRIPE_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'Erro ao criar sessão de checkout');
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        sessionId: data.id,
        url: data.url 
      }),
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
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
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

## 4. Testar

Após configurar:
1. Acesse a tela de pagamento
2. Selecione "Cartão de Crédito"
3. Clique em "Pagar com Cartão"
4. Você será redirecionado para o Stripe Checkout

## Nota

- Use a chave de **teste** do Stripe para desenvolvimento
- Use a chave de **produção** quando for para produção
- As URLs de sucesso e cancelamento são configuradas automaticamente

