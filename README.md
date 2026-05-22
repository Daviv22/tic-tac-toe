# Tic-Tac-Toe

Um Jogo da Velha contra a IA, com dificuldade ajustável e histórico de jogadas — construído com React, Tailwind CSS v4 e Vite.

🎮 **[Acesse o projeto ao vivo](https://daviv22.github.io/tic-tac-toe)**

## Funcionalidades

- **Jogo contra a IA** — o computador joga automaticamente como `O` após um pequeno delay para parecer mais natural
- **4 níveis de dificuldade** — Easy, Medium, Hard e Unbeatable
- **IA com Minimax** — no nível Unbeatable, a IA é imbatível; nos demais, ela tem uma chance de fazer uma jogada aleatória em vez da ótima
- **Histórico de jogadas** — permite voltar a qualquer ponto da partida
- **Detecção de vitória e empate** — o jogo identifica o vencedor ou empate automaticamente

## Tecnologias

- [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Vite](https://vite.dev/)

## Como executar localmente

```bash
git clone https://github.com/seu-usuario/tic-tac-toe.git
cd tic-tac-toe
npm install
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## Algoritmo da IA

A IA utiliza o algoritmo **Minimax** para calcular a jogada ótima. Nos níveis abaixo de Unbeatable, um fator de precisão controla a chance de a IA jogar aleatoriamente em vez de executar a jogada ideal — tornando-a progressivamente mais fácil de vencer.

| Dificuldade | Precisão da IA |
|---|---|
| Easy | 0% |
| Medium | 75% |
| Hard | 90% |
| Unbeatable | 100% |

## Autor

Davi Vitorino