# ⚠️ IMPORTANTE: Verificar Nome da Edge Function

## O Problema:
A Edge Function não está sendo encontrada. Isso significa que:
- A função não está deployada, OU
- A função tem um **nome diferente** do que estamos usando

## Como Verificar:

1. **Acesse o Supabase Dashboard:**
   - https://supabase.com/dashboard/project/ilelryywgokbuazmgbsg/functions

2. **Veja qual é o nome EXATO da sua função:**
   - Pode ser: `send-email`, `sendEmail`, `send_email`, ou outro nome
   - **Copie o nome exato**

3. **Me diga qual é o nome** ou altere no código:
   - Arquivo: `src/services/emailService.ts`
   - Linha: `const functionName = 'send-email';`
   - Altere para o nome exato da sua função

## Teste Rápido:

Você pode testar a função diretamente no Supabase Dashboard:
- Vá em "Edge Functions" > Sua função > "Invoke"
- Teste com um JSON simples para ver se funciona

## Alternativa Rápida:

Se quiser, posso criar uma solução que **não depende da Edge Function** e envia email diretamente (mas pode ter limitações de CORS dependendo do navegador).

