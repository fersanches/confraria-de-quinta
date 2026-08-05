# 🍖 Confraria de Quinta — Portal da Transparência

![Estático](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20JS-C8802D)
![Sem back-end](https://img.shields.io/badge/backend-nenhum-1B1B1B)
![Hospedagem](https://img.shields.io/badge/hospedado%20em-Cloudflare%20Pages-A5651F)

> Truco, cerveja e churrasco — e agora, transparência.

Site que mostra, em tempo real, quem já pagou a mensalidade, para onde foi
cada real gasto com o espaço de festas e quanto sobra em caixa. Sem login,
sem planilha escondida, sem "confia".

**🔗 confrariadequinta.com.br**

---

## Como funciona

Não existe banco de dados nem servidor. A "API" é uma aba do Google Sheets
publicada como CSV:

```
Google Sheets (Lançamentos + Despesas)
        │  publicadas na web em formato CSV
        ▼
   index.html  (busca o CSV, calcula os totais, desenha a página)
        │
        ▼
  Cloudflare Pages/Workers  (serve o arquivo estático)
```

Cada vez que alguém abre o site, o JavaScript busca o CSV mais recente
direto da planilha e recalcula tudo na hora — saldo, grade de pagamentos,
prestação de contas. A tesouraria só edita a planilha; o site nunca fica
desatualizado por mais do que o cache do Google leva pra atualizar (poucos
minutos).

## Estrutura

```
.
├── index.html    → a página inteira: HTML, CSS e JS em um arquivo só
├── logo.png      → logo do grupo
└── RUNBOOK.md    → passo a passo completo: planilha, domínio, deploy
```

Propositalmente um projeto sem build, sem `package.json`, sem dependência
instalada — só abrir e editar.

## Configuração

Tudo que muda de tempos em tempos mora num único bloco no topo do
`<script>` do `index.html`:

```js
const CONFIG = {
  nomeGrupo: "Confraria de Quinta",
  logoUrl: "logo.png",
  mensalidade: 45,
  saldoInicial: 2240,       // caixa trazido de antes deste controle existir
  pixChave: "...",
  pixTitular: "...",
  localizacaoUrl: "...",
  csvEntradas: "...",       // aba Lançamentos publicada em CSV
  csvDespesas: "...",       // aba Despesas publicada em CSV
};
```

Números de pagamento, saldo e status **nunca** são editados aqui — isso
vem todo da planilha. Só edite este bloco quando algo estrutural mudar
(valor da mensalidade, chave Pix, endereço do espaço).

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
  publicada — o site trabalha só com apelido.
- As abas publicadas em CSV são somente leitura; quem edita é só a
  tesouraria, direto no Google Sheets.
- Todo comprovante linkado é uma imagem hospedada no Drive do grupo, com
  acesso "qualquer pessoa com o link, leitor".

## Stack

HTML · CSS · JavaScript · [PapaParse](https://www.papaparse.com/) para ler
o CSV · Google Sheets como banco de dados · Cloudflare Pages/Workers para
hospedagem.

---

*Feito para a Confraria de Quinta 🍖🥩🍺🃏 — dúvidas, fala com a tesouraria
no grupo.*
