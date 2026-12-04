// Configuração do Firebase do projeto ortoflix-certificacao.
// Cole aqui os valores de: Console do Firebase > Configurações do projeto > Seus apps > App da Web.
export const FIREBASE_CONFIG = {
  apiKey: 'COLE_AQUI',
  authDomain: 'ortoflix-certificacao.firebaseapp.com',
  projectId: 'ortoflix-certificacao',
  appId: 'COLE_AQUI',
};

export const REGIAO_FUNCTIONS = 'southamerica-east1';

// Só para testes locais: ?emulador=1 na URL usa o emulador em vez do projeto real.
export const USAR_EMULADOR = new URLSearchParams(location.search).has('emulador');
