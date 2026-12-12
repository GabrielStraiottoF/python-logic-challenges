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

## Avaliação e integração com Microsoft Foundry Models

A correção usa duas camadas:

1. Validação local determinística para respostas cadastradas.
2. Quando a resposta não corresponde às alternativas locais, a API `/api/check-answer` consulta diretamente um modelo implantado no Microsoft Foundry pela API OpenAI Chat Completions.

**Esta integração não usa Foundry Agent Service, Microsoft Entra ID, Tenant ID, Client ID ou Client Secret.** O prompt pedagógico é enviado pelo backend em cada chamada. A resposta do estudante é analisada estaticamente; o código não é executado.

### Variáveis de ambiente

O arquivo `.env.example` contém os nomes das variáveis, sem credenciais. Para executar localmente, copie-o para `.env.local` e preencha os valores. Não envie o arquivo preenchido ao GitHub.

- `FOUNDRY_RESOURCE_ENDPOINT`: endpoint do recurso Foundry, por exemplo `https://<recurso>.services.ai.azure.com`. Não acrescente `/openai/v1`.
- `FOUNDRY_API_KEY`: chave de API do recurso Foundry.
- `FOUNDRY_MODEL_DEPLOYMENT`: nome exato da implantação do modelo, não necessariamente o nome comercial do modelo.

Na Vercel, cadastre as mesmas três variáveis em Settings → Environment Variables e faça um novo deploy. Não é necessário cadastrar Tenant ID, Client ID ou Client Secret.

### Como obter os valores

1. Abra o projeto no portal Microsoft Foundry.
2. Na página inicial do projeto, localize o endpoint e a chave de API do projeto/recurso. A documentação atual também permite obter o endpoint do recurso removendo `/api/projects/<projeto>` do endpoint do projeto.
3. Em Models + endpoints, confirme que existe uma implantação de modelo concluída e copie o nome exato da implantação.
4. Cadastre os três valores somente nas variáveis de ambiente da Vercel.

A API usada pelo backend é `POST {FOUNDRY_RESOURCE_ENDPOINT}/openai/v1/chat/completions`, com a chave enviada no cabeçalho `api-key`. O campo `model` recebe o nome da implantação configurada.

### Segurança e limitações

- A chave é lida exclusivamente no backend da Vercel; nunca a coloque em `app.js), HTML ou CSS.
- Não comite `.env.local`, `.env` ou qualquer arquivo com credenciais.
- A rota é pública e pode gerar consumo no modelo. Antes de uso público amplo, implemente rate limiting e controles contra abuso.
- Se o Foundry estiver indisponível ou mal configurado, a API retorna erro e não deve contabilizar a resposta como errada.
- A IA pode errar. O sistema não executa o código submetido nem substitui testes reais de execução.
- O progresso fica armazenado somente no navegador atual; não há conta ou sincronização entre dispositivos.

## Estrutura

- `index.html` — estrutura da interface.
- `styles.css` — identidade visual e responsividade.
- `app.js` — banco de questões, navegação, correção local e integração com a API.
- `api/check-answer.js` — endpoint server-side que consulta o modelo no Microsoft Foundry.
- `docs/PROMPT_COMPORTAMENTAL.md` — especificação comportamental do avaliador.

## Próximas evoluções possíveis

- Editor com múltiplas lacunas por questão.
- Novos conjuntos de exercícios e trilhas temáticas.
- Testes automatizados para validar o banco de questões.
- Persistência em nuvem, caso seja necessário sincronizar progresso entre dispositivos.

## Licença

Ainda não definida.
