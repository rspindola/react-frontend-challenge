# CineDash - Instruções de Setup e Desenvolvimento

## Pré-requisitos

Antes de começar, certifique-se de ter os seguintes itens instalados:

- **Node.js** - v18.15.0 ou superior (LTS recomendado)
- **npm** - v9.0.0 ou superior (vem com Node.js)
- **Git** - Para controle de versão
- **Chave da API TMDB** - Conta gratuita necessária (veja abaixo)

Você pode verificar suas instalações:

```bash
node --version   # Deve mostrar v18.15.0 ou superior
npm --version    # Deve mostrar v9.0.0 ou superior
```

## Setup da Chave da API TMDB

CineDash usa a **API do The Movie Database (TMDB)** para dados de filmes. Você precisa de uma chave de API gratuita para executar a aplicação.

### Passo 1: Criar uma Conta TMDB

1. Vá para [https://www.themoviedb.org/signup](https://www.themoviedb.org/signup)
2. Crie uma conta gratuita
3. Verifique seu endereço de email

### Passo 2: Solicitar uma Chave de API

1. Faça login na sua conta TMDB
2. Vá para **Settings** → **API**
3. Clique em **"Request an API Key"**
4. Escolha a opção **"Developer"**
5. Aceite os termos de uso
6. Preencha o formulário de aplicação:
   - **Application Name:** CineDash (ou qualquer nome)
   - **Application URL:** http://localhost:5173 (para desenvolvimento)
   - **Application Summary:** Aplicação de descoberta de filmes e watchlist
7. Envie o formulário
8. Copie sua **API Key (v3 auth)**

**Nota:** A chave da API geralmente é gerada instantaneamente.

## Instalação

### 1. Clonar o Repositório

```bash
git clone <repository-url>
cd react-frontend-challenge
```

### 2. Instalar Dependências

```bash
npm install
```

Isso instalará todos os pacotes necessários incluindo:

- React, TypeScript, Vite
- TanStack Query, TanStack Router
- Zustand, Axios
- TailwindCSS, Shadcn/ui
- Vitest, Testing Library

### 3. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```bash
cp .env.example .env.local
```

Edite `.env.local` e adicione sua chave da API TMDB:

```env
# Configuração da API TMDB
VITE_TMDB_API_KEY=sua_chave_da_api_aqui
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

**Importante:**

- Substitua `sua_chave_da_api_aqui` pela sua chave real da API TMDB
- NÃO commit `.env.local` para controle de versão (está no `.gitignore`)
- O prefixo `VITE_` é necessário para o Vite expor variáveis ao cliente

### 4. Verificar Setup

Verifique se as variáveis de ambiente estão carregadas:

```bash
npm run dev
```

Se você ver o erro `"Missing environment variable: VITE_TMDB_API_KEY"`, seu arquivo `.env.local` não está configurado corretamente.

## Desenvolvimento

### Iniciar Servidor de Desenvolvimento

```bash
npm run dev
```

Isso irá:

- Iniciar servidor de desenvolvimento Vite em `http://localhost:5173`
- Habilitar hot module replacement (HMR)
- Monitorar alterações em arquivos

**Credenciais Padrão (Auth Simulada):**

- Email: Qualquer formato de email válido (ex: `user@example.com`)
- Senha: Qualquer senha > 6 caracteres

### Build para Produção

```bash
npm run build
```

Isso irá:

1. Executar verificação de tipos TypeScript (`tsc -b`)
2. Fazer build do bundle de produção otimizado
3. Gerar saída no diretório `dist/`

### Pré-visualizar Build de Produção

```bash
npm run preview
```

Serve o build de produção localmente em `http://localhost:4173`

### Lint de Código

```bash
npm run lint
```

Executa ESLint para verificar questões de qualidade de código.

## Executando Testes

### Executar Todos os Testes

```bash
npm test
```

Executa todos os testes em modo watch (interativo).

### Executar Testes Uma Vez (Modo CI)

```bash
npm test -- --run
```

### Executar Testes com Cobertura

```bash
npm test -- --coverage
```

### Executar Arquivo de Teste Específico

```bash
npm test -- src/shared/utils/useDebounce.test.ts
```

### Arquivos de Teste

- **Testes Unitários:**
  - `src/shared/utils/useDebounce.test.ts` - Hook de debounce
  - `src/features/auth/schemas/login.schema.test.ts` - Validação de login
  - `src/features/watchlist/store/watchlist.store.test.ts` - Store de watchlist

- **Testes de Integração:**
  - `tests/integration/auth-flow.test.tsx` - Fluxo de autenticação
  - `tests/integration/watchlist-operations.test.tsx` - CRUD de watchlist

## Estrutura do Projeto

```
react-frontend-challenge/
├── src/
│   ├── app/              # Inicialização da app, router, layouts
│   ├── pages/            # Páginas de rota (Dashboard, Watchlist, MovieDetail, Login)
│   ├── widgets/          # Blocos UI complexos (Navbar, MovieCard, FilterBar)
│   ├── features/         # Interações do usuário (auth, theme, watchlist)
│   ├── entities/         # Entidades de negócio (movie)
│   ├── shared/           # Utilitários (http-client, constants, hooks)
│   ├── components/       # UI primitivos (Shadcn/ui)
│   └── test/             # Setup de testes
├── tests/                # Testes de integração
├── public/               # Assets estáticos
├── .env.local            # Variáveis de ambiente (VOCÊ CRIA ESTE)
├── .env.example          # Template de variáveis de ambiente
├── ARCHITECTURE.md       # Documentação de arquitetura
└── README.md             # Visão geral do projeto
```

## Scripts Disponíveis

| Comando                  | Descrição                           |
| ------------------------ | ----------------------------------- |
| `npm run dev`            | Iniciar servidor de desenvolvimento |
| `npm run build`          | Build para produção                 |
| `npm run preview`        | Pré-visualizar build de produção    |
| `npm run lint`           | Executar ESLint                     |
| `npm test`               | Executar testes em modo watch       |
| `npm test -- --run`      | Executar testes uma vez (CI)        |
| `npm test -- --coverage` | Executar testes com cobertura       |

## Funcionalidades

### Autenticação

- Login simulado (somente frontend)
- Validação de email e senha
- Persistência de sessão via localStorage
- Rotas protegidas

### Descoberta de Filmes

- Navegar filmes em alta
- Buscar por título (com debounce)
- Filtrar por gênero, ano, avaliação
- Paginação

### Watchlist

- Adicionar/remover filmes
- Armazenamento persistente (localStorage)
- Tabela ordenável (título, data, avaliação)
- Ver detalhes do filme

### Detalhes do Filme

- Informações abrangentes do filme
- Elenco com fotos
- Trailer do YouTube embedado
- Toggle de watchlist

### Tema

- Toggle modo claro/escuro
- Detecção de preferência do sistema
- Persistência entre sessões

## Atalhos de Teclado

- **Busca:** Focar input de busca com `/` (comportamento padrão do navegador)
- **Navegação:** Tab para navegar, Enter para ativar links/botões
- **Menu Mobile:** Menu hamburger para navegação em telas pequenas

## Resolução de Problemas

### "Missing environment variable: VITE_TMDB_API_KEY"

**Solução:**

1. Certifique-se de que `.env.local` existe na raiz do projeto
2. Verifique se `VITE_TMDB_API_KEY` está configurada corretamente
3. Reinicie o servidor de desenvolvimento (`Ctrl+C` e depois `npm run dev`)

### "Invalid API key or unauthorized"

**Solução:**

1. Verifique se sua chave da API está correta em `.env.local`
2. Verifique no dashboard do TMDB se a chave da API está ativa
3. Certifique-se de estar usando a **API Key (v3 auth)**, não o token v4

### Filmes não carregam

**Solução:**

1. Verifique o console do navegador para erros
2. Verifique a conexão com a internet
3. Verifique o status da API TMDB: [https://www.themoviedb.org/talk/category/5047958519c29526b50017d6](https://www.themoviedb.org/talk/category/5047958519c29526b50017d6)

### Erros do TypeScript

**Solução:**

1. Certifique-se de que as dependências estão instaladas: `npm install`
2. Verifique a versão do TypeScript: `npx tsc --version`
3. Reinicie o servidor TypeScript do VS Code

### Testes falhando

**Solução:**

1. Limpe o cache de testes: `npm test -- --clearCache`
2. Certifique-se de que todas as dependências estão instaladas
3. Verifique o ambiente de teste em `vitest.config.ts`

## Compatibilidade de Navegadores

**Navegadores Suportados:**

- Chrome/Edge (mais recente)
- Firefox (mais recente)
- Safari (mais recente)

**Versões Mínimas:**

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Limites de Taxa da API

A API TMDB tem limites de taxa:

- **40 requisições por 10 segundos** por endereço IP
- **1000 requisições por dia** para tier gratuito

A aplicação implementa:

- Caching de query (stale time de 5-10 minutos)
- Busca com debounce (400ms)
- Tratamento de erro para respostas 429

## Dicas de Desenvolvimento

### Hot Module Replacement (HMR)

Vite fornece HMR instantâneo. Alterações em componentes React serão atualizadas sem recarregar a página completa.

### Modo Strict do TypeScript

O projeto usa modo strict do TypeScript. Isso significa:

- Todas as variáveis devem ser tipadas
- Verificações de null/undefined necessárias
- Sem tipos `any` implícitos

### Debug

1. **React DevTools:** Instale a extensão React DevTools do navegador
2. **TanStack Query DevTools:** Incluído automaticamente no modo dev (canto inferior esquerdo)
3. **Logs do Console:** Erros da API são logados em http-client.ts

### Formatação de Código

O projeto usa Prettier (via integração IDE). Configure seu editor:

**VS Code:**

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

## Deploy

### Build

```bash
npm run build
```

### Deploy para Vercel

```bash
npm install -g vercel
vercel
```

### Deploy para Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Variáveis de Ambiente em Produção

Adicione as seguintes variáveis de ambiente na sua plataforma de hospedagem:

- `VITE_TMDB_API_KEY` - Sua chave da API TMDB
- `VITE_TMDB_BASE_URL` - `https://api.themoviedb.org/3`
- `VITE_TMDB_IMAGE_BASE_URL` - `https://image.tmdb.org/t/p`

## Suporte

Para questões relacionadas a:

- **API TMDB:** [Fóruns de Suporte TMDB](https://www.themoviedb.org/talk)
- **Setup do Projeto:** Verifique ARCHITECTURE.md para detalhes técnicos
- **Bugs:** Crie uma issue no repositório

## Licença

Este projeto é para fins educacionais como parte de um desafio de codificação frontend.

## Agradecimentos

- Dados de filmes fornecidos por [The Movie Database (TMDB)](https://www.themoviedb.org/)
- Componentes UI de [Shadcn/ui](https://ui.shadcn.com/)
- Ícones de [Lucide React](https://lucide.dev/)
