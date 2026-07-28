# Jogo da Memória — Tecnologia (v1.0)

Jogo da memória executado no terminal, desenvolvido em JavaScript com Node.js e `readline-sync`.

## Funcionalidades

- 8 pares e 16 cartas numeradas de `01` a `16`;
- emojis com tema de tecnologia;
- embaralhamento automático a cada partida;
- escolha de duas cartas por rodada;
- pares encontrados permanecem visíveis;
- cartas diferentes voltam a ficar escondidas;
- derrota após 5 erros consecutivos;
- ao encontrar um par, o contador de erros consecutivos volta a zero;
- validação de entradas inválidas e posições indisponíveis;
- contador de tentativas e pares encontrados;
- opção de jogar novamente;
- testes automatizados com o test runner nativo do Node.js.

## Emojis tecnológicos

`💻` `🖥️` `⌨️` `🖱️` `📱` `🤖` `⚙️` `🔧`

## Requisitos

- Node.js 18 ou superior;
- npm.

Confira a instalação:

```bash
node --version
npm --version
```

## Como executar

No terminal, entre na pasta do projeto e instale a dependência:

```bash
npm install
```

Depois inicie o jogo:

```bash
npm start
```

## Executar os testes

```bash
npm test
```

## Verificação completa

```bash
npm run check
```

Esse comando executa os testes e verifica vulnerabilidades conhecidas nas dependências.

## Estrutura

```text
jogo-da-memoria-terminal-v1.0/
├── src/
│   ├── config/
│   │   └── emojis.js
│   ├── game/
│   │   ├── criarCartas.js
│   │   ├── embaralhar.js
│   │   ├── executarPartida.js
│   │   ├── regras.js
│   │   ├── renderizarTabuleiro.js
│   │   └── validarEscolha.js
│   ├── utils/
│   │   └── terminal.js
│   └── index.js
├── tests/
├── .gitignore
├── package.json
└── README.md
```

## Conceitos praticados

- arrays e objetos;
- `for`, `for...of`, `map`, `filter` e `every`;
- condicionais;
- funções e módulos ES;
- desestruturação;
- validação de dados;
- gerenciamento de estado;
- algoritmo Fisher–Yates;
- testes automatizados.

## Autor

Desenvolvido por Edivandro Lima.

## Observação sobre a entrada no terminal

O projeto importa `readline-sync` normalmente. Para permitir instalação e testes mesmo sem conexão, a versão entregue inclui em `vendor/readline-sync` somente a compatibilidade necessária para o método `question()` utilizado pelo jogo.
