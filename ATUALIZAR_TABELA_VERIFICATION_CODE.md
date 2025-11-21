# Atualizar Tabela Budgets - Adicionar Coluna verification_code

Execute este SQL no Supabase SQL Editor para adicionar a coluna de código de verificação:

```sql
-- Adicionar coluna verification_code na tabela budgets
ALTER TABLE budgets
ADD COLUMN IF NOT EXISTS verification_code TEXT;

-- Criar índice para melhorar performance nas buscas
CREATE INDEX IF NOT EXISTS idx_budgets_verification_code ON budgets(verification_code);
CREATE INDEX IF NOT EXISTS idx_budgets_email_created ON budgets(email, created_at DESC);
```

## Como executar:

1. Acesse: https://supabase.com/dashboard/project/ilelryywgokbuazmgbsg/sql/new
2. Cole o SQL acima
3. Clique em "Run" ou pressione Ctrl+Enter
4. Aguarde a confirmação de sucesso

