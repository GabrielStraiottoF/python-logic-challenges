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

## Avaliação e integração com Azure AI Foundry

A correção usa duas camadas:

1. Validação local determinística para as respostas cadastradas.
2. Quando a resposta não corresponde às alternativas, a API `/api/check-answer` consulta o modelo configurado no Azure AI Foundry para avaliar equivalência semântica e fornecer feedback pedagógico.

O conteúdo enviado pelo estudante **não é executado como Python**. O modelo faz análise estática; não substitui um interpretador Python ou uma suíte de testes.

### Variáveis de ambiente na Vercel

Configure estas variáveis no projeto Vercel `python-logic-challenges` (Production e Preview, conforme necessário):

- `AZURE_OPENAI_ENDPOINT`: endpoint base do recurso Azure OpenAI compatível, por exemplo `https://SEU-RECURSO.openai.azure.com` (sem barra final).
- `AZURE_OPENAI_API_KEY`: chave do recurso. Mantenha como variável sensível; nunca no frontend ou no repositório.
- `AZURE_OPENAI_DEPLOYMENT`: nome exato do deployment criado no Azure AI Foundry. O nome do deployment pode ser diferente do nome do modelo.
- `AZURE_OPENAI_API_STYLE`: opcional; use `azure-openai` para endpoint Azure OpenAI (`/openai/deployments/...`) ou `foundry-model-inference` para endpoint de inferência do catálogo Foundry (`/models/chat/completions`). Padrão: `azure-openai`.
- `AZURE_OPENAI_API_VERSION`: opcional; padrão `2024-10-21` para `azure-openai` e `2024-05-01-preview` para `foundry-model-inference`.

O nome “GPT-4-mini” precisa corresponder ao modelo/deployment realmente disponível na sua região e no seu projeto Foundry. Se a opção pretendida for GPT-4o mini, selecione esse modelo no Foundry e informe aqui o nome exato do deployment.

A integração suporta os dois formatos de Chat Completions descritos acima. Se o Foundry fornecer outro protocolo ou autenticação, será necessário adaptar a rota.

### Segurança e limitações

- As credenciais são lidas exclusivamente no backend da Vercel. Nunca use prefixo `NEXT_PUBLIC_` nem as coloque em `app.js`.
- A API limita o tamanho das entradas e a quantidade de tokens de resposta, mas ainda precisa de proteção contra abuso/rate limiting antes de uso público amplo. Uma rota pública pode gerar consumo no recurso Azure.
- Se o Azure estiver sem configuração ou indisponível, a aplicação informa que a avaliação por IA falhou e permite tentar novamente; não contabiliza a tentativa como errada.
- A IA não executa código e pode cometer erros de julgamento. O prompt orientador está em `docs/PROMPT_COMPORTAMENTAL.md`.
- O progresso fica armazenado somente no navegador atual. Não existe conta ou sincronização entre dispositivos.

## Estrutura

- `index.html` — estrutura da interface.
- `styles.css` — identidade visual e responsividade.
- `app.js` — banco de questões, navegação, correção local e integração com a API.
- `api/check-answer.js` — endpoint server-side que consulta o Azure AI Foundry.
- `docs/PROMPT_COMPORTAMENTAL.md` — especificação comportamental do avaliador.

## Próximas evoluções possíveis

- Editor com múltiplas lacunas por questão.
- Novos conjuntos de exercícios e trilhas temáticas.
- Testes automatizados para validar o banco de questões.
- Persistência em nuvem, caso seja necessário sincronizar progresso entre dispositivos.

## Licença

Ainda não definida.