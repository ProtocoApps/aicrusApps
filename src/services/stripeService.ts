const SUPABASE_URL = 'https://ilelryywgokbuazmgbsg.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlsZWxyeXl3Z29rYnVhem1nYnNnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MzIxMzMsImV4cCI6MjA3OTIwODEzM30.MJosNZF_rskfuFAMTjQf4Uu4vQiENG5F59nH1DD7cpo';

export async function createStripeCheckout(
  amount: number,
  email?: string
): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    const successUrl = `${window.location.origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${window.location.origin}/payment`;

    const payload = {
      amount,
      email: email || null,
      successUrl,
      cancelUrl,
    };

    const response = await fetch(`${SUPABASE_URL}/functions/v1/create-stripe-checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'apikey': SUPABASE_ANON_KEY,
      },
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();

    if (!response.ok) {
      let errorData;
      try {
        errorData = JSON.parse(responseText);
      } catch {
        errorData = { error: responseText || `Erro HTTP ${response.status}` };
      }
      throw new Error(errorData.error || errorData.message || `Erro HTTP ${response.status}`);
    }

    let result;
    try {
      result = JSON.parse(responseText);
    } catch {
      result = { success: true };
    }

    if (result.url) {
      // Redirecionar para o Stripe Checkout
      window.location.href = result.url;
      return { success: true, url: result.url };
    }

    return { success: false, error: 'URL de checkout não retornada' };
  } catch (error: any) {
    console.error('Erro ao criar checkout do Stripe:', error);
    return { success: false, error: error.message || 'Erro desconhecido ao criar checkout' };
  }
}

