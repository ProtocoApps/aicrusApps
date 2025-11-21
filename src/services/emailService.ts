const SUPABASE_URL = 'https://ilelryywgokbuazmgbsg.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlsZWxyeXl3Z29rYnVhem1nYnNnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MzIxMzMsImV4cCI6MjA3OTIwODEzM30.MJosNZF_rskfuFAMTjQf4Uu4vQiENG5F59nH1DD7cpo';

export async function sendBudgetEmail(
  email: string,
  totalPrice: number,
  config: any,
  pdfBase64?: string,
  verificationCode?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    console.log('=== INICIANDO ENVIO DE EMAIL ===');
    console.log('Email:', email);
    console.log('URL da função:', `${SUPABASE_URL}/functions/v1/super-task`);
    
    const payload = {
      email: email,
      totalPrice: totalPrice,
      config: {
        appType: config.appType,
        screens: config.screens,
        apis: config.apis,
        selectedFeatures: config.selectedFeatures,
      },
      pdfBase64: pdfBase64 || null,
      verificationCode: verificationCode || null,
    };
    
    console.log('Payload:', payload);
    
    // Usar a Edge Function do Supabase que já está criada
    // A URL real é /functions/v1/super-task (conforme mostrado no dashboard)
    const functionName = 'super-task';
    const functionUrl = `${SUPABASE_URL}/functions/v1/${functionName}`;
    
    console.log('Tentando chamar função:', functionUrl);
    
    const response = await fetch(functionUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'apikey': SUPABASE_ANON_KEY,
      },
      body: JSON.stringify(payload),
    });

    console.log('Response status:', response.status);
    console.log('Response ok:', response.ok);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));

    const responseText = await response.text();
    console.log('Response text completo:', responseText);

    if (!response.ok) {
      let errorData;
      try {
        errorData = JSON.parse(responseText);
      } catch {
        errorData = { error: responseText || `Erro HTTP ${response.status}` };
      }
      console.error('Erro na resposta:', errorData);
      
      // Se a função não foi encontrada, dar mensagem clara
      if (errorData.code === 'NOT_FOUND' || response.status === 404) {
        throw new Error(`⚠️ Edge Function '${functionName}' não encontrada. Verifique no Supabase Dashboard se a função está deployada. Acesse: https://supabase.com/dashboard/project/ilelryywgokbuazmgbsg/functions`);
      }
      
      throw new Error(errorData.error || errorData.message || `Erro HTTP ${response.status}`);
    }

    let result;
    try {
      result = JSON.parse(responseText);
      console.log('Resultado parseado:', result);
    } catch {
      result = { success: true };
      console.log('Resposta não é JSON, assumindo sucesso');
    }

    console.log('=== EMAIL ENVIADO COM SUCESSO ===');
    return { success: true };
  } catch (error: any) {
    console.error('=== ERRO COMPLETO ===');
    console.error('Tipo do erro:', error.constructor.name);
    console.error('Mensagem:', error.message);
    console.error('Stack:', error.stack);
    console.error('Erro completo:', error);
    return { success: false, error: error.message || 'Erro desconhecido ao enviar email' };
  }
}

