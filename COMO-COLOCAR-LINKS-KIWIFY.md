# Como colocar os links da Kiwify na Página de Vendas (SP-ÁGUAS v4.0)

Toda a configuração de preços, links da Kiwify e WhatsApp de suporte fica em **um único arquivo**: [`config.js`](config.js).

## Arquitetura do Combo (2 opções compatíveis)

O site já vem pronto com **Seletor de Ênfase no Banner do Combo** e **2 botões em cada card específico** (`Levar no Combo c/ Vol. 00 — R$ 89,90` e `Só esta ênfase — R$ 67,00`). Você pode configurar na Kiwify de duas formas:

### Opção A (Recomendada — Máxima Conversão): 8 Combos cadastrados na Kiwify
1. Cadastre os 9 produtos avulsos (`Vol. 00` a `Vol. 08`) e cole cada checkout em `kiwifyUrl`.
2. Cadastre os 8 combos (`Combo Vol. 00 + Vol. 01`, ..., `Combo Vol. 00 + Vol. 08` por R$ 89,90) e cole cada checkout em `comboKiwifyUrl` dentro do respectivo volume (`01` a `08`) em `site/config.js`.
3. Dica extra na Kiwify: nos produtos avulsos (`Vol. 01` a `Vol. 08`, R$ 67,00), ative o **Order Bump do Vol. 00 por +R$ 22,90** direto no checkout!

### Opção B (Mais rápida): 1 Link Geral de Combo / Order Bump
Se preferir começar vendendo antes de criar os 8 combos separados, basta colar um link em `featuredCombo.kiwifyUrl` — sempre que `comboKiwifyUrl` estiver vazio, o botão do Combo usa automaticamente `featuredCombo.kiwifyUrl` como fallback.

## Passo a passo (leva menos de 2 minutos)

1. Abra `site/config.js` (ou edite direto no GitHub clicando no ícone de lápis ✏️).
2. Preencha `kiwifyUrl` e `comboKiwifyUrl` (e, opcionalmente, `whatsappSupport` para ativar o botão flutuante direto no WhatsApp — se ficar vazio, ele direciona para o Direct de `@luciana.bertolla`).
3. Faça commit e push na branch `main`. O **GitHub Pages** atualiza automaticamente em cerca de 1 minuto!

> **Comportamento inteligente:** enquanto um link estiver vazio (`""`), clicar no botão abre um modal convidando o candidato a mandar `"COMBO"` ou `"AGUAS"` no Direct de `@luciana.bertolla` já informando qual volume/combo ele escolheu.
