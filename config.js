/* =====================================================================
   CONFIGURAÇÃO DO PORTAL — Confraria de Quinta
   =====================================================================
   Esse é o único arquivo que você precisa editar no dia a dia.
   Depois de salvar, é só dar git commit + git push — o deploy no
   Cloudflare Pages acontece sozinho.

   Números de pagamento, saldo e status de "quem pagou" NÃO se editam
   aqui — isso tudo vem direto da planilha (csvEntradas / csvDespesas).
   Edite este arquivo só quando algo estrutural mudar: valor da
   mensalidade, chave Pix, endereço do espaço, ou as URLs do CSV.
   ===================================================================== */
const CONFIG = {
  nomeGrupo: "Confraria de Quinta",
  logoUrl: "logo.png",  // arquivo no mesmo repositório, ao lado do index.html
  mensalidade: 45,

  // Saldo já em caixa antes deste portal existir (meses anteriores).
  // Entra direto na conta do saldo, somado ao que os lançamentos mostram.
  saldoInicial: 2240,

  // Dados para pagamento da mensalidade, mostrados na seção "Como pagar".
  pixChave: "9c9e7f4b-2321-4d97-83b9-dce87dad5f89",
  pixTitular: "PicPay — Fernando Sanches",

  // Link do Google Maps do espaço de festas.
  localizacaoUrl: "https://maps.app.goo.gl/g2F3XFA6XpAoWhxQ9?g_st=iw",
  localizacaoNome: "Espaço de festas",

  // Apelidos dos membros ativos. Vem publicado da planilha (csvMembros,
  // logo abaixo) — não edite a lista aqui. O array serve só de reserva,
  // caso a publicação da planilha esteja fora do ar; deixe vazio ([])
  // depois de configurar o csvMembros.
  membrosAtivosReserva: [],

  // No Google Sheets: Arquivo > Compartilhar > Publicar na web > escolha a aba > CSV.
  // Cole aqui as três URLs geradas. Enquanto estiverem vazias, a página mostra dados de exemplo.
  csvEntradas: "",      // aba Lançamentos:      data,membro,mes_ref,valor,comprovante
  csvDespesas: "",      // aba Despesas:         data,descricao,categoria,valor,comprovante
  csvMembros: "",       // aba auxiliar Público: apelido,ativo  (nunca a aba Membros crua — ver RUNBOOK)
};
