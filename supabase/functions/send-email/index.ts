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
    const { email, totalPrice, config, pdfBase64, verificationCode } = await req.json();

    // Preparar anexos se houver PDF
    const attachments = pdfBase64 ? [
      {
        content: pdfBase64,
        filename: 'orcamento-aicrus.pdf',
        type: 'application/pdf'
      }
    ] : [];

    const appTypeLabel = config.appType === 'mobile' ? 'App Mobile' : 'Web App';
    const screensLabel = config.screens === '20+' ? 'Mais de 20' : `${config.screens} telas`;
    const apiLabel = config.apis === 'none' ? 'Nenhuma' :
                     config.apis === '1-2' ? 'Básica (1-2 APIs)' :
                     config.apis === '3-5' ? 'Média (3-5 APIs)' : 'Alta (5+ APIs)';

    const response = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Orçamentos <onboarding@resend.dev>',
        to: email,
        subject: 'Seu Orçamento - Aicrus',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #22c55e;">Orçamento de Aplicativo</h2>
            <p>Olá,</p>
            <p>Segue abaixo o orçamento detalhado do seu aplicativo${pdfBase64 ? ' e em anexo o PDF completo' : ''}:</p>
            
            <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #111827;">Informações do Projeto</h3>
              <p><strong>Tipo de Aplicativo:</strong> ${appTypeLabel}</p>
              <p><strong>Número de Telas:</strong> ${screensLabel}</p>
              <p><strong>Complexidade de APIs:</strong> ${apiLabel}</p>
              <p><strong>Funcionalidades Selecionadas:</strong> ${config.selectedFeatures.length} funcionalidades</p>
            </div>
            
            <p style="color: #6b7280; font-size: 12px; margin-top: 20px;">
              *O valor total e o detalhamento completo estão disponíveis no PDF em anexo.
            </p>
            
            ${verificationCode ? `
            <div style="background-color: #f0f9ff; border: 2px solid #22c55e; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
              <p style="margin: 0 0 10px 0; font-size: 14px; font-weight: 600; color: #111827;">🔐 CÓDIGO DE VERIFICAÇÃO</p>
              <p style="margin: 0; font-size: 13px; color: #374151; line-height: 1.6;">
                O código de verificação está <strong>dentro do PDF anexado</strong>. Abra o PDF e localize o código para continuar com o orçamento e realizar o pagamento.
              </p>
            </div>
            ` : ''}
            
            <p>Em caso de dúvidas, entre em contato conosco.</p>
            <p>Atenciosamente,<br><strong>Equipe Aicrus</strong></p>
          </div>
        `,
        attachments: attachments,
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

