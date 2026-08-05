# 🍖 Confraria de Quinta — Portal da Transparência

![Estático](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20JS-C8802D)
![Sem back-end](https://img.shields.io/badge/backend-nenhum-1B1B1B)
![Hospedagem](https://img.shields.io/badge/hospedado%20em-Cloudflare%20Pages-A5651F)

> Truco, cerveja e churrasco — e agora, transparência.

Site que mostra, em tempo real, quem já pagou a mensalidade, para onde foi
cada real gasto com o espaço de festas e quanto sobra em caixa. Sem login,
sem planilha escondida, sem "confia".

**🔗 confrariadequinta.com.br**
**📂 github.com/fersanches/confraria-de-quinta**

---

## Como funciona

Não existe banco de dados nem servidor. A "API" são três abas do Google
Sheets publicadas como CSV:

```
Google Sheets
  ├── Lançamentos  (quem pagou, quando, comprovante)
  ├── Despesas     (o que saiu do caixa, comprovante)
  └── Público      (apelido + ativo — espelho de Membros, sem nome completo)
        │  cada aba publicada na web em formato CSV
        ▼
   index.html + config.js   (busca os 3 CSVs, calcula os totais, desenha a página)
        │
        ▼
  Cloudflare Pages/Workers  (serve os arquivos estáticos)
```

Cada vez que alguém abre o site, o JavaScript busca os CSVs mais recentes
direto da planilha e recalcula tudo na hora — saldo, grade de pagamentos,
prestação de contas. A tesouraria só edita a planilha; o site nunca fica
desatualizado por mais do que o cache do Google leva pra atualizar (poucos
minutos).

A grade "Quem já pagou" nasce do cruzamento entre `Público` (quem está
ativo hoje) e `Lançamentos` (quem já pagou cada mês) — ninguém marca
pendência à mão, e quem nunca lançou nada aparece pendente automaticamente,
em vez de simplesmente não aparecer.

## Estrutura

```
.
├── index.html    → estrutura, estilo e lógica da página
├── config.js     → tudo que você edita no dia a dia (ver abaixo)
├── logo.png      → logo do grupo
└── RUNBOOK.md    → passo a passo completo: planilha, domínio, deploy
```

Propositalmente um projeto sem build, sem `package.json`, sem dependência
instalada — só abrir e editar.

## Configuração

Tudo que muda de tempos em tempos mora no `config.js`, separado do
`index.html` para não precisar mexer em código pra trocar um valor:

```js
const CONFIG = {
  nomeGrupo: "Confraria de Quinta",
  logoUrl: "logo.png",
  mensalidade: 45,
  saldoInicial: 2240,          // caixa trazido de antes deste controle existir
  pixChave: "...",
  pixTitular: "...",
  localizacaoUrl: "...",
  membrosAtivosReserva: [],    // só usado se csvMembros estiver fora do ar
  csvEntradas: "...",          // aba Lançamentos publicada em CSV
  csvDespesas: "...",          // aba Despesas publicada em CSV
  csvMembros:  "...",          // aba Público publicada em CSV
};
```

Números de pagamento, saldo e status **nunca** são editados aqui — isso
vem todo da planilha. Quem entra ou sai do grupo também não se edita
aqui: isso é só na aba `Membros`, no Sheets. Edite o `config.js` só quando
algo estrutural mudar (valor da mensalidade, chave Pix, endereço do
espaço, ou as URLs dos CSVs).

O passo a passo completo de configuração — planilha, publicação em CSV,
domínio, deploy — está no [`RUNBOOK.md`](./RUNBOOK.md).

## Rodando localmente

Não precisa de nada instalado além de um navegador:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Privacidade

- O nome completo dos membros mora só na aba `Membros`, que **nunca** é
  publicada — o site e a aba `Público` trabalham só com apelido.
- As abas publicadas em CSV são somente leitura; quem edita é só a
  tesouraria, direto no Google Sheets.
- A planilha em si (link de edição) não é divulgada publicamente, mesmo
  com permissão de leitor — ela ainda expõe nome completo e a estrutura
  interna. O que é público de propósito já está nos CSVs publicados.
- Todo comprovante linkado é uma imagem hospedada no Drive do grupo, com
  acesso "qualquer pessoa com o link, leitor".
- A chave Pix mostrada no site é intencionalmente pública — é o meio de
  pagamento do grupo, não um dado sigiloso.

## Stack

HTML · CSS · JavaScript · [PapaParse](https://www.papaparse.com/) para ler
o CSV · Google Sheets como banco de dados · Cloudflare Pages/Workers para
hospedagem · domínio próprio via Registro.br.

---

*Feito para a Confraria de Quinta 🍖🥩🍺🃏 — dúvidas, fala com a tesouraria
no grupo.*
