# 📋 Instruções para Configurar o Supabase

## ⚠️ IMPORTANTE: Criar a Tabela no Supabase

Antes de usar o sistema, você precisa criar a tabela `budgets` no seu banco de dados Supabase.

### Passo a Passo:

1. **Acesse o Supabase Dashboard:**
   - Vá para: https://supabase.com/dashboard
   - Entre na sua conta
   - Selecione o projeto: `ilelryywgokbuazmgbsg`

2. **Abra o SQL Editor:**
   - No menu lateral, clique em "SQL Editor"
   - Ou acesse diretamente: https://supabase.com/dashboard/project/ilelryywgokbuazmgbsg/sql

3. **Execute o SQL:**
   - Copie e cole o SQL abaixo no editor
   - Clique em "Run" ou pressione Ctrl/Cmd + Enter

```sql
-- Criar tabela de orçamentos
CREATE TABLE IF NOT EXISTS budgets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  app_type TEXT NOT NULL,
  screens TEXT NOT NULL,
  apis TEXT NOT NULL,
  selected_features TEXT[] NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_budgets_email ON budgets(email);
CREATE INDEX IF NOT EXISTS idx_budgets_created_at ON budgets(created_at);

-- Permitir acesso público (se necessário)
ALTER TABLE budgets ENABLE ROW LEVEL SECURITY;

-- Política para permitir inserção pública
CREATE POLICY "Permitir inserção pública" ON budgets
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Política para permitir leitura pública
CREATE POLICY "Permitir leitura pública" ON budgets
  FOR SELECT
  TO public
  USING (true);
```

4. **Verificar se a tabela foi criada:**
   - Vá em "Table Editor" no menu lateral
   - Você deve ver a tabela `budgets` listada

## ✅ Após criar a tabela:

O sistema estará pronto para salvar os orçamentos no Supabase automaticamente quando o usuário enviar o email!

