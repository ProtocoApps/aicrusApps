export type Step = 'config' | 'summary' | 'contact' | 'payment';
export type AppType = 'mobile' | 'web';
export type ScreenCount = '5' | '10' | '20' | '20+';
export type ApiCount = 'none' | '1-2' | '3-5' | '5+';

export interface Feature {
  id: string;
  name: string;
  category: string;
  price: number;
}

export interface AppConfig {
  appType: AppType;
  screens: ScreenCount;
  apis: ApiCount;
  selectedFeatures: string[];
}

export const FEATURES: Feature[] = [
  // AUTENTICAÇÃO
  {
    id: 'auth-email',
    name: 'Email e senha',
    category: 'AUTENTICAÇÃO',
    price: 400,
  },
  {
    id: 'auth-social',
    name: 'Login Social (Google, Facebook)',
    category: 'AUTENTICAÇÃO',
    price: 600,
  },
  {
    id: 'auth-sms',
    name: 'SMS',
    category: 'AUTENTICAÇÃO',
    price: 500,
  },
  // CHAT/COMUNICAÇÃO
  {
    id: 'chat-realtime',
    name: 'Chat em tempo real',
    category: 'CHAT/COMUNICAÇÃO',
    price: 1500,
  },
  {
    id: 'chat-comments',
    name: 'Comentários e Avaliações',
    category: 'CHAT/COMUNICAÇÃO',
    price: 800,
  },
  // NOTIFICAÇÕES
  {
    id: 'notif-push',
    name: 'Notificações Push',
    category: 'NOTIFICAÇÕES',
    price: 600,
  },
  {
    id: 'notif-email',
    name: 'Notificações por Email',
    category: 'NOTIFICAÇÕES',
    price: 400,
  },
  // FUNCIONALIDADES DE LOCALIZAÇÃO
  {
    id: 'location-maps',
    name: 'Geolocalização e Mapas',
    category: 'FUNCIONALIDADES DE LOCALIZAÇÃO',
    price: 900,
  },
  {
    id: 'location-tracking',
    name: 'Rastreamento em tempo real',
    category: 'FUNCIONALIDADES DE LOCALIZAÇÃO',
    price: 1200,
  },
  // PRODUTOS/SERVIÇOS
  {
    id: 'products-catalog',
    name: 'Catálogo de Produtos',
    category: 'PRODUTOS/SERVIÇOS',
    price: 1500,
  },
  {
    id: 'products-cart',
    name: 'Carrinho de Compras',
    category: 'PRODUTOS/SERVIÇOS',
    price: 1200,
  },
  {
    id: 'products-scheduling',
    name: 'Agendamento de Serviços',
    category: 'PRODUTOS/SERVIÇOS',
    price: 1800,
  },
  // PAGAMENTOS
  {
    id: 'payment-gateway',
    name: 'Gateway de Pagamento (Cartão)',
    category: 'PAGAMENTOS',
    price: 1500,
  },
  {
    id: 'payment-pix',
    name: 'Pagamento via Pix',
    category: 'PAGAMENTOS',
    price: 1000,
  },
  {
    id: 'payment-subscription',
    name: 'Assinaturas/Recorrência',
    category: 'PAGAMENTOS',
    price: 2000,
  },
  // RELATÓRIOS
  {
    id: 'reports-history',
    name: 'Histórico de uso',
    category: 'RELATÓRIOS',
    price: 800,
  },
  {
    id: 'reports-export',
    name: 'Exportar PDF / Excel',
    category: 'RELATÓRIOS',
    price: 1000,
  },
  {
    id: 'reports-charts',
    name: 'Gráficos e estatísticas',
    category: 'RELATÓRIOS',
    price: 1500,
  },
  // EXPERIÊNCIA VISUAL
  {
    id: 'visual-theme',
    name: 'Tema claro/escuro',
    category: 'EXPERIÊNCIA VISUAL',
    price: 600,
  },
  {
    id: 'visual-icons',
    name: 'Ícones customizados',
    category: 'EXPERIÊNCIA VISUAL',
    price: 800,
  },
  {
    id: 'visual-animations',
    name: 'Animações',
    category: 'EXPERIÊNCIA VISUAL',
    price: 1000,
  },
  {
    id: 'visual-responsive',
    name: 'Interface responsiva',
    category: 'EXPERIÊNCIA VISUAL',
    price: 1200,
  },
];

