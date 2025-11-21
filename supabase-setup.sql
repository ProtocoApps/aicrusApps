-- SQL para criar a tabela de orçamentos no Supabase
-- Execute este SQL no SQL Editor do Supabase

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

-- Criar índice para busca por email
CREATE INDEX IF NOT EXISTS idx_budgets_email ON budgets(email);

-- Criar índice para busca por data
CREATE INDEX IF NOT EXISTS idx_budgets_created_at ON budgets(created_at);

