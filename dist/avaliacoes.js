/*
  AVALIAÇÕES DE PACIENTES — edite somente este arquivo.

  Enquanto a lista "avaliacoes" estiver vazia, a seção "O que nossos pacientes
  dizem" fica oculta no site. Ela aparece sozinha, antes do mapa, assim que
  houver pelo menos uma avaliação válida.

  Use apenas avaliações reais, copiadas do perfil da clínica (por exemplo, no
  Google), com o comentário original e sem edição.

  Cada avaliação usa este formato:

    {
      nome: 'Nome como aparece no Google',
      nota: 5,                                   // número inteiro de 1 a 5
      comentario: 'Comentário original, sem editar.',
      data: '2025-03-12',                        // opcional: AAAA-MM-DD ou AAAA-MM
      fonte: 'Google'                            // opcional
    },

  AVALIAÇÕES FICTÍCIAS: enquanto não houver avaliações reais, a lista abaixo
  traz exemplos inventados com "ilustrativa: true". Eles aparecem no site com a
  etiqueta "AVALIAÇÕES ILUSTRATIVAS" e o aviso de que não são de pacientes reais.
  Ao colar avaliações reais, apague os exemplos (ou tire "ilustrativa: true" só
  das reais). Nunca remova essa marca de um comentário inventado.

  As três primeiras da lista aparecem primeiro. As demais ficam atrás do botão
  "Ver mais avaliações". Comentários longos ganham o botão "Ler mais".

  Links (deixe '' enquanto não tiver o endereço confirmado):
  - perfilGoogle: link do perfil da clínica no Google Maps. Mostra o botão
    "Ver avaliações no Google".
  - linkNovaAvaliacao: link de "Escrever uma avaliação" gerado pelo Google
    Perfil da Empresa (Pedir avaliações). Mostra "Deixar uma avaliação".

  Nota geral (opcional): copie a média e o total exibidos no perfil do Google.
  Só aparece se perfilGoogle também estiver preenchido. Use null para ocultar.

  Depois de salvar, confira com "npm run check" e veja a prévia com "npm run dev".
*/
window.YUMED_AVALIACOES = {
  perfilGoogle: '',
  linkNovaAvaliacao: '',
  notaMedia: null,       // ex.: 4.9
  totalAvaliacoes: null, // ex.: 128

  avaliacoes: [
    // Cole as avaliações aqui, uma por bloco { ... }, separadas por vírgula.

    // ===== EXEMPLOS FICTÍCIOS (demonstração) — substituir por avaliações reais =====
    {
      nome: 'Mariana S.',
      nota: 5,
      comentario: 'Fui muito bem recebida desde a recepção. A dentista explicou cada etapa da avaliação com calma e me mostrou as opções sem pressa nenhuma. Saí de lá entendendo exatamente o que precisava fazer.',
      ilustrativa: true
    },
    {
      nome: 'Cláudia M.',
      nota: 4,
      comentario: 'Fiz minha avaliação para alinhadores e gostei muito da forma como tudo foi conduzido. O escaneamento foi rápido e consegui ver na tela como estavam meus dentes, o que ajudou bastante a entender o plano. A equipe da recepção também foi muito atenciosa para encaixar os horários na minha rotina, que é bem corrida. Só tirei uma estrela porque precisei remarcar uma consulta por um imprevisto na agenda, mas me avisaram com antecedência e resolveram rápido. No geral, uma experiência muito boa e acolhedora.',
      ilustrativa: true
    },
    {
      nome: 'Rafael T.',
      nota: 5,
      comentario: 'Sempre tive receio de dentista e aqui foi a primeira vez que me senti à vontade. Ambiente tranquilo, atendimento pontual e muita paciência para responder minhas dúvidas.',
      ilustrativa: true
    },
    {
      nome: 'Bruno A.',
      nota: 5,
      comentario: 'Levei meus pais para uma consulta de prevenção e o cuidado com eles foi impecável. Explicações claras, sem termos complicados.',
      ilustrativa: true
    },
    {
      nome: 'Helena P.',
      nota: 5,
      comentario: 'Espaço lindo e muito calmo. Dá para perceber o cuidado nos detalhes, do café na recepção à forma como a equipe conversa com a gente.',
      ilustrativa: true
    }
  ]
};
