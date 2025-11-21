# 📧 Instruções para Configurar Edge Function do Supabase

## ⚠️ IMPORTANTE: Configurar Edge Function para Enviar Emails

O Resend não permite requisições diretas do frontend por questões de segurança. Por isso, precisamos usar uma Edge Function do Supabase.

### Passo a Passo:

1. **Instalar Supabase CLI:**
   ```bash
   npm install -g supabase
   ```

2. **Fazer login no Supabase:**
   ```bash
   supabase login
   ```

3. **Linkar o projeto:**
   ```bash
   supabase link --project-ref ilelryywgokbuazmgbsg
   ```

4. **Criar a Edge Function:**
   ```bash
   supabase functions new send-email
   ```

5. **Copiar o código:**
   - O arquivo `supabase/functions/send-email/index.ts` já foi criado
   - Copie o conteúdo para a função no Supabase

6. **Configurar variável de ambiente:**
   - No Supabase Dashboard, vá em "Edge Functions"
   - Selecione a função `send-email`
   - Vá em "Settings" > "Secrets"
   - Adicione: `RESEND_API_KEY` = `re_ZxUXWxB2_3crpjzta8Nd8LTQtSRG2r9c8`

7. **Deploy da função:**
   ```bash
   supabase functions deploy send-email
   ```

## 🔄 Alternativa Simples (Sem Edge Function):

Se preferir não usar Edge Functions, podemos fazer o envio de email diretamente do frontend usando uma solução alternativa ou você pode criar um endpoint backend simples.

**Opção mais rápida:** Por enquanto, o sistema salva no Supabase e gera o PDF. O usuário pode baixar o PDF manualmente ou você pode implementar o envio de email depois.

