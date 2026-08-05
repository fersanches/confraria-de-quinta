# Runbook — Portal da Transparência da Confraria de Quinta

Tempo estimado: 40 a 60 minutos na primeira vez. Depois, a manutenção é lançar as
linhas na planilha.

**Arquivos deste pacote**

| Arquivo | Para onde vai |
|---|---|
| `confraria-de-quinta-caixa.xlsx` | Google Drive, convertido em Google Sheets |
| `index.html` | repositório do GitHub |
| `config.js` | repositório do GitHub, ao lado do `index.html` |
| `logo.png` | repositório do GitHub, ao lado do `index.html` |

---

## Parte 1 — Planilha no Google Sheets

### 1.1 Criar a conta do grupo

Crie uma conta Google nova, só para a tesouraria (ex.: `confrariadequinta@gmail.com`).
Não use sua conta pessoal: o dia que a tesouraria mudar de mão, você entrega a conta
inteira e nada se perde.

Guarde a senha em um gerenciador e cadastre um telefone de recuperação.

### 1.2 Subir a planilha

1. Entre no Drive com a conta do grupo.
2. **Novo → Upload de arquivo →** `confraria-de-quinta-caixa.xlsx`.
3. Clique com o botão direito no arquivo → **Abrir com → Planilhas Google**.
4. **Arquivo → Salvar como Planilhas Google.** Isso gera a versão nativa; pode apagar
   o `.xlsx` original depois.

### 1.3 Preparar as abas

1. Na aba **Lancamentos**, apague a linha 2 (a linha de exemplo, em cinza).
2. Na aba **Despesas**, apague a linha 2 pelo mesmo motivo.
3. Na aba **Membros**, confira apelidos e a coluna `ativo`.
4. Na aba **Resumo**, confirme a mensalidade na célula B3.

> **Atenção ao `mes_ref`.** A coluna vem formatada como texto e precisa continuar
> assim: `2026-08`, `2026-09`. Se o Sheets converter para data, a página passa a ler
> `01/08/2026` e o cruzamento com a grade quebra. Se acontecer, selecione a coluna e
> use **Formatar → Número → Texto simples**.

### 1.4 Criar a aba "Público" (roster sem nome completo)

O site precisa saber quem está ativo no grupo, mas a aba `Membros` tem o
nome completo — que nunca pode ser publicado. Uma aba auxiliar resolve
isso, expondo só apelido e status:

1. Crie uma aba nova chamada **Público**.
2. Em `A1`, digite `apelido`; em `B1`, `ativo`.
3. Em `A2`, cole a fórmula:
   ```
   =QUERY(Membros!B2:C, "select B, C where B is not null", 0)
   ```
   Isso puxa só as colunas `apelido` e `ativo` da aba Membros — o nome
   completo (coluna A de lá) nunca entra nesta aba. A lista se preenche
   sozinha e se atualiza sempre que você mexer em Membros.

Depois disso, você **edita apelidos/status só na aba Membros**, como já
fazia — a aba Público é só um espelho automático dela.

### 1.5 Publicar as três abas em CSV

Para cada uma das abas **Lancamentos**, **Despesas** e **Público**:

1. **Arquivo → Compartilhar → Publicar na web.**
2. Aba **Link**, selecione a aba específica (não "documento inteiro").
3. Formato: **Valores separados por vírgula (.csv)**.
4. Marque **Republicar automaticamente quando forem feitas alterações**.
5. **Publicar** e copie a URL. Guarde as três — vão para o `config.js` na parte 3.

As URLs ficam parecidas com:
`https://docs.google.com/spreadsheets/d/e/2PACX-.../pub?gid=123456&single=true&output=csv`

### 1.6 Compartilhar com o grupo

**Compartilhar → Acesso geral → Qualquer pessoa com o link → Leitor.**
Edição fica só com você e um segundo tesoureiro, adicionados nominalmente.

### 1.7 Pasta dos comprovantes

1. No Drive da conta do grupo, crie `Comprovantes` e, dentro dela, uma pasta por ano.
2. Na pasta, **Compartilhar → Qualquer pessoa com o link → Leitor**.
3. Quando o comprovante cair no WhatsApp, salve o arquivo na pasta do ano com o nome
   `2026-08 Alvarus.jpg`, copie o link do arquivo e cole na coluna `comprovante`.

---

## Parte 2 — Publicar o site

Você já tem o domínio. A recomendação é **Cloudflare Pages**: é gratuito, o deploy sai
a cada `git push`, o certificado HTTPS é automático e o DNS fica no mesmo painel.
Se preferir ficar só no GitHub, a alternativa está em 2.4.

### 2.1 Repositório

```bash
mkdir confraria-de-quinta && cd confraria-de-quinta
git init
# copie index.html e logo.png para esta pasta
git add .
git commit -m "portal da transparencia"
git branch -M main
git remote add origin git@github.com:SEU_USUARIO/confraria-de-quinta.git
git push -u origin main
```

O repositório pode ser público — não há segredo nenhum no `index.html`. Se preferir
privado, o Cloudflare Pages funciona igual.

### 2.2 Cloudflare Pages

1. Crie a conta em `dash.cloudflare.com` (use a conta do grupo).
2. **Workers & Pages → Create → Pages → Connect to Git**, autorize o GitHub e escolha
   o repositório.
3. Framework preset: **None**. Build command: deixe vazio. Output directory: `/`.
4. **Save and Deploy.** Em um minuto o site sobe em `confraria-de-quinta.pages.dev`.

### 2.3 Apontar o domínio

No Cloudflare, **Add a site**, digite seu domínio. Ele mostra dois nameservers, algo
como `ana.ns.cloudflare.com` e `bob.ns.cloudflare.com`.

No **Registro.br**: entre em Painel → seu domínio → **Alterar servidores DNS** e troque
pelos dois do Cloudflare. A propagação leva de minutos a algumas horas.

Depois, no projeto do Pages: **Custom domains → Set up a domain**, informe o domínio
(e repita para `www`). O Cloudflare cria os registros e emite o certificado sozinho.

### 2.4 Alternativa: GitHub Pages

Se quiser manter o DNS no próprio Registro.br:

1. No repositório: **Settings → Pages → Source: Deploy from a branch → main / (root)**.
2. Em **Custom domain**, informe o domínio e salve.
3. No Registro.br, em **Editar zona DNS**, crie quatro registros A para o domínio raiz
   apontando para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e
   `185.199.111.153`, e um CNAME de `www` para `SEU_USUARIO.github.io`.
4. Volte em Settings → Pages e marque **Enforce HTTPS** (aparece depois que o
   certificado é emitido).

A propagação de DNS pode levar até 24 horas.

---

## Parte 3 — Ligar a página na planilha

Abra o `config.js` (não mexa no `index.html` para isso) e preencha:

```js
const CONFIG = {
  nomeGrupo: "Confraria de Quinta",
  logoUrl: "logo.png",
  mensalidade: 45,
  csvEntradas: "COLE_AQUI_A_URL_DA_ABA_LANCAMENTOS",
  csvDespesas: "COLE_AQUI_A_URL_DA_ABA_DESPESAS",
  csvMembros:  "COLE_AQUI_A_URL_DA_ABA_PUBLICO",
};
```

`git commit` e `git push`. O deploy é automático. Quando as três URLs estiverem
preenchidas, o aviso amarelo de "dados de exemplo" desaparece.

### Como conferir

- Abra o site e compare o saldo com a célula B7 (ou B8, se você já inseriu a linha
  de caixa inicial) da aba **Resumo**. Têm que bater.
- Confira se os 19 apelidos aparecem na grade "Quem já pagou" — inclusive quem
  ainda não lançou nenhum pagamento, que deve aparecer com a linha toda tracejada.
- Lance um pagamento na planilha, espere alguns minutos e recarregue a página.
- Adicione ou desative alguém na aba **Membros** e confira se a grade acompanha.
- Se der o aviso de "não deu para ler a planilha", quase sempre é a publicação de
  alguma aba que caiu. Refaça o passo 1.5.

> O CSV publicado tem cache de alguns minutos. A página já contorna isso somando um
> parâmetro de tempo na URL, mas um atraso curto entre lançar e aparecer é normal.

---

## Parte 4 — Rotina mensal

| Quando | O que fazer |
|---|---|
| Ao receber cada Pix | Salvar o comprovante na pasta do ano e lançar a linha em `Lancamentos` |
| Ao pagar o espaço | Lançar em `Despesas` com o comprovante |
| Quando alguém entra ou sai do grupo | Atualizar apelido/`ativo` na aba `Membros` — a aba `Público` e o site acompanham sozinhos |
| Todo dia 10 | Olhar a grade do site e cobrar quem está em aberto |
| Todo mês de janeiro | Baixar a pasta `Comprovantes` do ano anterior e guardar em outro lugar |

### Backup anual

No Drive: botão direito na pasta do ano → **Fazer o download** (vem um `.zip`). Guarde
em um HD ou em outro serviço de nuvem. Cinco anos é tempo mais que suficiente para uma
conta ser perdida por senha esquecida ou celular trocado.

---

## Decisões que já estão embutidas

- **Só apelidos no site.** Nome completo mora apenas na aba `Membros`, que não é
  publicada. O portal é público — qualquer um com o link vê a página.
- **Nada de valor de conta, chave Pix ou telefone na planilha.** Se precisar dessa
  informação, guarde num documento separado, sem compartilhamento.
- **O site é só leitura.** Não existe login nem formulário: quem lança é a tesouraria,
  na planilha. Isso é o que mantém a coisa gratuita e sem manutenção.
- **A grade de status é calculada.** Ninguém preenche a matriz de quem pagou; ela nasce
  do cruzamento entre a aba `Membros` (quem está ativo) e `Lancamentos` (quem já pagou
  cada mês). Só a aba `Membros` é editada à mão — `Público` e a grade acompanham sozinhas.
- **`config.js` é separado do `index.html`.** Ajustes de rotina (URLs de CSV, valor da
  mensalidade, Pix) ficam nesse arquivo menor, sem precisar tocar no HTML.
