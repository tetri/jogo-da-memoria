# Jogo da Memória

[![Licença](https://img.shields.io/github/license/tetri/jogo-da-memoria?color=blue)](LICENSE)
[![Último commit](https://img.shields.io/github/last-commit/tetri/jogo-da-memoria)](https://github.com/tetri/jogo-da-memoria/commits/master)
[![Tamanho](https://img.shields.io/github/repo-size/tetri/jogo-da-memoria)](https://github.com/tetri/jogo-da-memoria)

Jogo da memória para dois jogadores com grade configurável. Desenvolvido com HTML, CSS e JavaScript puro — sem dependências externas.

## Como jogar

1. Acesse [tetri.github.io/jogo-da-memoria](https://tetri.github.io/jogo-da-memoria) ou abra o `index.html` no navegador
2. Clique em uma carta para virá-la
3. Clique em outra carta para encontrar o par correspondente
4. **Acertou** o par? O jogador ganha 1 ponto e continua jogando
5. **Errou**? As cartas viram de volta e passa a vez para o outro jogador
6. Vence quem tiver mais pares quando todas as cartas forem combinadas

## Funcionalidades

- **Dois jogadores** com placar individual e indicador de vez
- **Nomes editáveis** — clique no nome na sidebar para personalizar
- **Grade configurável** — de `3x2` (6 cartas) até `6x5` (30 cartas)
- **Cartas com inclinação aleatória** — leve variação visual entre as cartas
- **Layout responsivo** — funciona em desktop e mobile (sidebar vira header em telas pequenas)
- **Teclado** — navegação por `Tab` + `Enter`/`Espaço` para virar cartas

## Tecnologias

- HTML5 semântico com ARIA
- CSS3 (Grid, Flexbox, Custom Properties, animações 3D)
- JavaScript ES2022 (classes com campos privados)

## Projeto

```
index.html      — Estrutura da página
style.css       — Estilos e layout
script.js       — Lógica do jogo (classe MemoryGame)
```

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE) para mais informações.
