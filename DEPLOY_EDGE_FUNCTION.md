# 🚀 Deploy Rápido da Edge Function

## Opção 1: Via Supabase Dashboard (Mais Fácil)

1. **Acesse:** https://supabase.com/dashboard/project/ilelryywgokbuazmgbsg/functions
2. **Clique em "Create a new function"**
3. **Nome:** `send-email`
4. **Cole o código** do arquivo `supabase/functions/send-email/index.ts`
5. **Vá em "Settings" > "Secrets"**
6. **Adicione:** `RESEND_API_KEY` = `re_ZxUXWxB2_3crpjzta8Nd8LTQtSRG2r9c8`
7. **Clique em "Deploy"**

## Opção 2: Via CLI (Mais Rápido)

```bash
# 1. Instalar Supabase CLI
npm install -g supabase

# 2. Login
supabase login

# 3. Linkar projeto
supabase link --project-ref ilelryywgokbuazmgbsg

# 4. Deploy da função
supabase functions deploy send-email

# 5. Configurar secret (via dashboard ou CLI)
supabase secrets set RESEND_API_KEY=re_ZxUXWxB2_3crpjzta8Nd8LTQtSRG2r9c8
```

## ✅ Após o deploy:

A função estará disponível em:
`https://ilelryywgokbuazmgbsg.supabase.co/functions/v1/send-email`

E o sistema funcionará automaticamente!

