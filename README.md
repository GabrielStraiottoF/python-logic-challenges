# PyQuest — Desafios de lógica Python

Plataforma estática para praticar lógica de programação com exercícios de completar lacunas em código Python.

## Recursos

- 24 desafios divididos em quatro níveis: Fácil, Intermediário, Avançado e Mestre.
- Uma lacuna por questão, com validação de respostas alternativas e normalização de espaços.
- Feedback imediato, explicação e resposta esperada.
- Dicas opcionais.
- Indicadores de acertos, aproveitamento e progresso.
- Persistência local com `localStorage`.
- Layout responsivo para desktop e dispositivos móveis.
- HTML, CSS e JavaScript puros, sem dependências de runtime.

## Executar localmente

Abra `index.html` no navegador. Para desenvolvimento, também é possível iniciar um servidor estático:

```bash
python -m http.server 8000
```

Acesse http://localhost:8000.

## Segurança e escopo

As respostas são verificadas por comparação com alternativas previamente cadastradas. O conteúdo digitado pelo usuário **não é executado como Python** no navegador. Isso evita executar código arbitrário em uma aplicação de exercícios.

O progresso fica armazenado somente no navegador atual. Não existe conta, API ou banco de dados nesta versão.

## Estrutura

- `index.html` — estrutura da interface.
- `styles.css` — identidade visual e responsividade.
- `app.js` — banco de questões, navegação, correção e progresso.

## Próximas evoluções possíveis

- Editor com múltiplas lacunas por questão.
- Novos conjuntos de exercícios e trilhas temáticas.
- Testes automatizados para validar o banco de questões.
- Persistência em nuvem, caso seja necessário sincronizar progresso entre dispositivos.

## Licença

Ainda não definida.