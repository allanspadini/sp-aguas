# Como colocar os links da Kiwify na Página de Vendas (SP-ÁGUAS)

Toda a configuração de preços e links da Kiwify fica em **um único arquivo**: [`config.js`](config.js).

## Passo a passo (leva menos de 2 minutos)

1. Abra o arquivo `site/config.js` (ou edite diretamente no GitHub em `https://github.com/allanspadini/sp-aguas/blob/main/config.js` clicando no ícone de lápis ✏️).
2. Em cada produto (`featuredCombo` e `products` de `00` a `08`), cole o link de checkout da Kiwify dentro das aspas de `kiwifyUrl`:
   ```js
   kiwifyUrl: "https://pay.kiwify.com.br/SEU_CODIGO_AQUI"
   ```
3. Se quiser ajustar algum preço, edite os campos `oldPrice` e `price` no mesmo arquivo.
4. Salve/faça commit na branch `main`. O **GitHub Pages** atualiza o site automaticamente em cerca de 1 minuto!

> **Comportamento inteligente:** enquanto `kiwifyUrl` estiver vazio (`""`), clicar no botão de compra abre um aviso elegante convidando o visitante a mandar `"AGUAS"` no Direct de `@luciana.bertolla`. Assim que você preencher o link da Kiwify, o botão passa a abrir o checkout diretamente.
