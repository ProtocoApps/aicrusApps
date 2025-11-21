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

