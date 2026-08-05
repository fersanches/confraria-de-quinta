# Configuração da Confraria de Quinta

## Planilha

- Título: `Confraria de Quinta`
- ID: `1uHqFRkBxGlM3w0PUp4FlvN6ylh_leeLBXpyLu_b0CvM`
- Abas relevantes: `Membros`, `Lancamentos`, `Despesas`
- Colunas de `Lancamentos`: `data`, `membro`, `mes_ref`, `valor`, `comprovante`
- Colunas de `Despesas`: `data`, `descricao`, `categoria`, `valor`, `comprovante`

Sempre confirmar títulos, IDs de abas e cabeçalhos ao vivo antes de editar.

## Pasta mensal

- Convenção de nome: `MMYYYY`, por exemplo `082026`.
- Localizar a pasta do mês corrente no Drive; não presumir que o ID da pasta anterior continua válido.

## Apelidos confirmados

- `Sanxeira` -> `Guilherme Henrique Antunes Sanches`
- `Jura` -> `Jurandir Leite da Silva Junior`

Para todos os demais membros, ler o mapeamento atual na aba `Membros`. A planilha ao vivo é a fonte de verdade.

## Regras financeiras

- Mensalidade padrão: `R$ 45,00`.
- `mes_ref`: mês corrente do fechamento em `YYYY-MM`, usando `America/Sao_Paulo`.
- `data`: data efetiva da transação mostrada no comprovante.
- Despesas devem ser preservadas mesmo quando o valor for diferente de R$ 45,00.
- Arquivos referenciados por `Lancamentos` ou `Despesas` não podem ser excluídos.
- Uma devolução pode comprovar mensalidade líquida quando pagamento original menos devolução resultar em R$ 45,00; registrar a data da transação original e relatar a exceção.
