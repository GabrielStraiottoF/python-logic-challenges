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

## Avaliação e integração com Microsoft Foundry Agent Service

A correção usa duas camadas:

1. Validação local determinística para as respostas cadastradas.
2. Quando a resposta não corresponde às alternativas, a API `/api/check-answer` consulta o agente gerenciado no Microsoft Foundry, chamado por padrão `avaliador-pyquest`.

O backend chama o protocolo OpenAI Responses do agente. O conteúdo enviado pelo estudante **não é executado como Python**; o agente faz análise estática e devolve uma avaliação estruturada.

### Variáveis de ambiente na Vercel

Configure no projeto `python-logic-challenges`, em Production e Preview conforme necessário:

- `FOUNDRY_PROJECT_ENDPOINT`: endpoint do projeto, no formato `https://<recurso>.services.ai.azure.com/api/projects/<projeto>`.
- `FOUNDRY_AGENT_NAME`: nome registrado do agente. Padrão: `avaliador-pyquest`.
- `AZURE_TENANT_ID`: ID do tenant Microsoft Entra.
- `AZURE_CLIENT_ID`: ID de um aplicativo (service principal) registrado no Microsoft Entra.
- `AZURE_CLIENT_SECRET`: segredo desse aplicativo. Cadastre como variável sensível; nunca no frontend ou no repositório.
- `FOUNDRY_ISOLATION_KEY`: opcional. Só configure se o endpoint do agente estiver configurado para isolamento por Header. Use um valor estável gerado por você. Não é autenticação.

### Permissões e configuração do agente

1. No Microsoft Entra, crie ou use um aplicativo/service principal para o backend.
2. Conceda a esse principal a função **Foundry Agent Consumer** (ou função RBAC equivalente com permissão de invocação) no escopo apropriado do projeto/agente.
3. No Foundry, confirme que o agente se chama `avaliador-pyquest`, está ativo e expõe o protocolo **Responses**.
4. Configure as instruções do agente com o conteúdo de `docs/PROMPT_COMPORTAMENTAL.md`.
5. Cadastre os valores acima nas Environment Variables da Vercel e faça um novo deploy.

**Importante sobre versões:** `agent_version` é útil para identificar/pinar uma versão de Prompt Agent no serviço/SDK. A chamada HTTP de produção usa o endpoint estável do agente; a versão servida é controlada pelo version selector configurado no Foundry. Se quiser estabilidade, fixe a versão ativa no portal. Hosted Agents usam a versão configurada no próprio endpoint e não exigem `agent_version`.

**Importante sobre isolamento:** `isolation_key` não autentica o aplicativo nem substitui RBAC. O código só envia `x-ms-user-isolation-key` quando `FOUNDRY_ISOLATION_KEY` estiver definida. Se o endpoint estiver no modo Entra, o Foundry deriva o isolamento da identidade autenticada e ignora essa chave.

A API obtém um token Microsoft Entra usando client credentials e o escopo `https://ai.azure.com/.default`. O Foundry Agent Service não aceita API Key nesse endpoint. Portanto, não configure `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_DEPLOYMENT` ou `AZURE_OPENAI_API_STYLE` para esta integração.

### Segurança e limitações

- Credenciais são lidas exclusivamente no backend da Vercel.
- O segredo do aplicativo Microsoft Entra deve ter validade monitorada e ser rotacionado periodicamente.
- A rota é pública e pode gerar consumo no agente/modelo. Antes de uso público amplo, implemente rate limiting e controles contra abuso.
- Se o Foundry estiver indisponível ou mal configurado, a resposta não é contabilizada como errada; o estudante pode tentar novamente.
- A IA pode errar. Não executamos o código submetido nem substituímos o julgamento por testes reais de execução.
- O progresso fica armazenado somente no navegador atual; não há conta ou sincronização entre dispositivos.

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