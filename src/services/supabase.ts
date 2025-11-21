import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ilelryywgokbuazmgbsg.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlsZWxyeXl3Z29rYnVhem1nYnNnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MzIxMzMsImV4cCI6MjA3OTIwODEzM30.MJosNZF_rskfuFAMTjQf4Uu4vQiENG5F59nH1DD7cpo';

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface BudgetData {
  email: string;
  appType: string;
  screens: string;
  apis: string;
  selectedFeatures: string[];
  totalPrice: number;
  verificationCode?: string;
  createdAt?: string;
}

export async function saveBudgetToSupabase(data: BudgetData) {
  try {
    const { error } = await supabase
      .from('budgets')
      .insert([{
        email: data.email,
        app_type: data.appType,
        screens: data.screens,
        apis: data.apis,
        selected_features: data.selectedFeatures,
        total_price: data.totalPrice,
        verification_code: data.verificationCode,
        created_at: new Date().toISOString()
      }]);

    if (error) {
      console.error('Erro ao salvar no Supabase:', error);
      
      // Se a tabela não existir, retornar erro específico
      if (error.code === 'PGRST205') {
        throw new Error('Tabela não encontrada. Por favor, execute o SQL de criação da tabela no Supabase. Veja INSTRUCOES_SUPABASE.md');
      }
      
      throw error;
    }

    return { success: true };
  } catch (error: any) {
    console.error('Erro ao salvar no Supabase:', error);
    throw error;
  }
}

// Função para validar código de verificação
export async function verifyCode(email: string, code: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { data, error } = await supabase
      .from('budgets')
      .select('verification_code')
      .eq('email', email)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error) {
      console.error('Erro ao verificar código:', error);
      return { success: false, error: 'Erro ao verificar código' };
    }

    if (!data || data.verification_code !== code) {
      return { success: false, error: 'Código inválido' };
    }

    return { success: true };
  } catch (error: any) {
    console.error('Erro ao verificar código:', error);
    return { success: false, error: 'Erro ao verificar código' };
  }
}

