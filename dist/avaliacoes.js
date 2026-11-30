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
  ]
};
