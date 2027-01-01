# Bingo Tradicional

Aplicação web simples e responsiva para realização de sorteios do jogo tradicional de bingo, desenvolvida com **HTML5**, **CSS3** e **JavaScript**.

## Objetivo do Projeto

Facilitar a condução de rodadas de bingo diretamente pelo navegador, sorteando números aleatórios de **01 a 80** sem repetições e exibindo o histórico de números já sorteados de forma clara e organizada.

**Acesse online (GitHub Pages):** https://josehroberto.github.io/bingo/

## Recursos Existentes

- **Sorteio aleatório sem repetição**: Sorteia números de `01` a `80` garantindo que um número já sorteado não seja exibido novamente na mesma rodada.
- **Botão "SORTEAR"**: Realiza o sorteio do próximo número e é desabilitado automaticamente quando todos os 80 números são sorteados.
- **Destaque do número atual**: Exibe o último número sorteado em destaque com fonte ampliada.
- **Lista de números sorteados**: Mostra todos os números já sorteados na rodada em **ordem numérica crescente**.
- **Contador de números restantes**: Informa quantos números ainda restam no globo.
- **Botão "Nova Rodada"**: Reinicia o sorteio, limpando a lista e restaurando os 80 números disponíveis. Quando já houver números sorteados, exibe um alerta de confirmação (*"Tem certeza?"* com **Continuar** e **Cancelar**) para evitar cliques acidentais.
- **Layout responsivo**: Adaptado para telas de desktop e dispositivos móveis.

## Estrutura de Arquivos

- `index.html`: Estrutura da página.
- `style.css`: Estilização e regras de responsividade.
- `script.js`: Lógica do sorteio, ordenação e controle da rodada.

## Como Usar

1. Abra o arquivo `index.html` em qualquer navegador moderno.
2. Clique em **SORTEAR** para sortear um número.
3. Acompanhe os números sorteados na seção **Lista números sorteados**.
4. Clique em **Nova Rodada** quando quiser reiniciar o jogo.
