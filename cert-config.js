// Configuração do Firebase do projeto ortoflix-certificacao.
// Estes valores são públicos por natureza; a segurança vem das regras do Firestore.
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyCuoLXNCvmia26E7Ta9eWiAx1KS7ITkz8A',
  authDomain: 'ortoflix-certificacao.firebaseapp.com',
  projectId: 'ortoflix-certificacao',
  storageBucket: 'ortoflix-certificacao.firebasestorage.app',
  messagingSenderId: '142510244050',
  appId: '1:142510244050:web:764ce35cb9304e173fad0b',
};

export const REGIAO_FUNCTIONS = 'southamerica-east1';

// Só para testes locais: ?emulador=1 na URL usa o emulador em vez do projeto real.
export const USAR_EMULADOR = new URLSearchParams(location.search).has('emulador');
