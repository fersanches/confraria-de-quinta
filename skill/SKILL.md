---
name: confraria-reconciliar-comprovantes
description: Reconciliar comprovantes Pix em imagens ou PDFs do Google Drive com a planilha Confraria de Quinta. Usar para identificar pagadores, mapear nomes e apelidos pela aba Membros, preencher ou corrigir data, mes_ref, valor e link na aba Lancamentos, conferir comprovantes da aba Despesas e limpar arquivos inválidos do Drive com proteção contra exclusões indevidas.
---

# Reconciliar comprovantes da Confraria

Executar o fechamento mensal da Confraria de Quinta com evidência dos comprovantes e alterações mínimas na planilha.

Antes de agir, ler [references/confraria.md](references/confraria.md).

## Fluxo

1. Confirmar a planilha e a pasta mensal do Drive. Preferir a pasta nomeada `MMYYYY` correspondente ao mês corrente no fuso `America/Sao_Paulo`.
2. Ler metadados da planilha e intervalos limitados das abas `Membros`, `Lancamentos` e `Despesas` antes de qualquer escrita.
3. Listar os arquivos da pasta e ler cada comprovante:
   - extrair pagador, recebedor, valor, data/hora e ID da transação;
   - usar a data da transação exibida no comprovante, nunca a data de upload, modificação ou o nome do arquivo;
   - confirmar que o recebedor é o responsável da confraria ou que o comprovante pertence claramente ao fluxo financeiro solicitado.
4. Classificar o arquivo:
   - mensalidade: valor de R$ 45,00;
   - mensalidade líquida: combinação comprovada cujo resultado líquido seja R$ 45,00, como pagamento de R$ 50,00 com devolução de R$ 5,00;
   - despesa: arquivo referenciado na aba `Despesas`, independentemente do valor;
   - não relacionado: nenhum vínculo válido com `Lancamentos` ou `Despesas`.
5. Mapear o pagador para o membro:
   - normalizar maiúsculas, acentos e espaços somente para comparação;
   - preferir correspondência com o nome completo lido ao vivo na aba `Membros`;
   - aplicar os apelidos confirmados em `references/confraria.md`;
   - não escolher entre correspondências ambíguas sem evidência.
6. Atualizar a linha correta em `Lancamentos`:
   - `data`: data do comprovante em `YYYY-MM-DD`;
   - `mes_ref`: mês corrente em `YYYY-MM`, mesmo quando o comprovante for pago nos primeiros dias do mês;
   - `valor`: R$ 45,00 para mensalidade;
   - `comprovante`: URL observada no Drive, sem inventar IDs ou URLs;
   - preservar membro, fórmulas, validações, estilos e células fora do escopo.
7. Deduplicar por ID da transação ou, na ausência dele, pela combinação pagador + valor + data/hora. Não vincular o mesmo comprovante a dois membros.
8. Antes de excluir qualquer arquivo, montar o conjunto de URLs/IDs referenciados em `Lancamentos` e `Despesas`:
   - nunca excluir arquivo referenciado em qualquer uma das duas abas;
   - nunca excluir despesa por ter valor diferente de R$ 45,00;
   - excluir arquivo não relacionado somente com autorização explícita do usuário e após confirmar o alvo exato;
   - tratar exclusão permanente como destrutiva e informar o que foi removido.
9. Escrever pelo conector do Google Sheets. Se a escrita falhar especificamente por escopo insuficiente, usar a planilha autenticada no Chrome como fallback e verificar por leitura independente do conector.
10. Reabrir os intervalos alterados e conferir datas, referências, valores, links e ausência de alterações colaterais. Relatar exceções claramente.

## Guardas

- Não usar o nome do arquivo como prova quando o conteúdo estiver disponível.
- Não usar o mês da data do pagamento como `mes_ref`; usar o mês corrente do fechamento.
- Não apagar arquivos apenas porque não são mensalidades.
- Não substituir comprovante válido por arquivo mais recente sem comparar pagador, valor, data e ID da transação.
- Quando um comprovante documentar devolução, analisar a transação original e o valor líquido antes de classificá-lo.
