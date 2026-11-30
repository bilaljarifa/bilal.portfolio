export const chatWithMeProject = {
  demo: 'https://chatwithme-demo.bushyolive128.chatgpt.site/',
  en: {
    title: 'ChatWithMe',
    demoLabel: 'Try interactive demo',
    brief: 'ChatWithMe is a real-time messaging app for direct and group conversations. Users can find people with shared interests, send friend requests, and see who is online. The interactive demo uses sample conversations and saves changes in your browser.',
    briefPoints: [
      ['Live conversations', 'Socket.IO carries messages, typing indicators, and online status updates. The chat interface also supports replies and reactions.'],
      ['Accounts and groups', 'The Express API handles authentication and stores users, friend lists, groups, and messages in MongoDB.'],
      ['Interface customization', 'The React interface uses Tailwind CSS and DaisyUI and offers several themes, including dark mode.'],
    ],
  },
  fr: {
    title: 'ChatWithMe',
    demoLabel: 'Essayer la démo interactive',
    brief: 'ChatWithMe est une application de messagerie en temps réel pour les conversations privées et de groupe. Les utilisateurs peuvent trouver des personnes qui partagent leurs centres d’intérêt, envoyer des demandes d’amitié et voir qui est en ligne. La démo interactive utilise des conversations fictives et enregistre les modifications dans votre navigateur.',
    briefPoints: [
      ['Conversations en direct', 'Socket.IO transmet les messages, les indicateurs de saisie et le statut de connexion. La messagerie permet aussi de répondre aux messages et d’y réagir.'],
      ['Comptes et groupes', 'L’API Express gère l’authentification et stocke les utilisateurs, les listes d’amis, les groupes et les messages dans MongoDB.'],
      ['Personnalisation de l’interface', 'L’interface React utilise Tailwind CSS et DaisyUI et propose plusieurs thèmes, dont un mode sombre.'],
    ],
  },
};
