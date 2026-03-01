#!/bin/bash

# Script para reescrever mensagens de commit sem referências a tasks

git filter-branch -f --msg-filter '
MSG=$(cat)
COMMIT_HASH=$(git rev-parse HEAD 2>/dev/null || echo "")

case "$COMMIT_HASH" in
  b44de59*)
    echo "chore: inicializar projeto Vite com React e TypeScript

Configuração inicial do projeto usando Vite como bundler, React 18 e TypeScript em modo estrito"
    ;;
  fc3b824*)
    echo "chore: configurar TailwindCSS e Shadcn/ui

Setup do TailwindCSS e instalação dos componentes base do Shadcn/ui (Button, Input, Card, Toast, Skeleton, Badge, Separator)"
    ;;
  596cb7e*)
    echo "chore: instalar dependências principais do projeto

Instalação das bibliotecas principais: TanStack Query, TanStack Router, TanStack Table, Zustand (gerenciamento de estado), Zod (validação), React Hook Form, Axios, Vitest e React Testing Library"
    ;;
  a5181ab*|0b6ec0d*)
    echo "feat: estruturar projeto com Feature-Sliced Design

Criação da estrutura de pastas seguindo FSD com camadas: app, pages, widgets, features, entities e shared. Configuração do TanStack Router com rotas principais e QueryClientProvider para gerenciamento de cache"
    ;;
  7af4c16*)
    echo "feat: implementar infraestrutura base da aplicação

- Configuração de stores Zustand com persist middleware
- Cliente HTTP Axios com interceptors para API TMDB
- Definição de tipos TypeScript para entidades
- Serviços de API e hooks customizados do TanStack Query
- Utilitário de debounce e guards de autenticação"
    ;;
  af116af*)
    echo "fix: ajustar versão do TailwindCSS para compatibilidade

Downgrade do TailwindCSS para v3.4 para resolver problemas de compatibilidade com PostCSS"
    ;;
  5397502*)
    echo "fix: adicionar paleta de cores customizada ao Tailwind

Inclusão de cores personalizadas no config do Tailwind para componentes Shadcn/ui"
    ;;
  edbbd82*)
    echo "feat: implementar lógica de redirecionamento na rota raiz

Adição de redirecionamento na rota principal baseado no status de autenticação do usuário"
    ;;
  7ad6aeb*)
    echo "feat: implementar sistema de autenticação completo

- Schema de validação Zod para login (email RFC 5322 + senha > 6 chars)
- Hooks useLogin e useLogout com geração de token UUID
- Página de login com React Hook Form
- AuthGuard para proteção de rotas
- Testes de integração do fluxo de autenticação
- Store Zustand com persistência para sessão"
    ;;
  66541d6*)
    echo "feat: desenvolver dashboard de descoberta de filmes

- Componente MovieCard com poster, título, ano, rating e botão de watchlist
- Skeleton loaders durante carregamento
- Barra de filtros (gênero, ano, avaliação)
- Busca com debounce de 400ms
- Paginação de resultados
- Estados vazios e notificações de erro via toast
- Integração com hooks do TanStack Query (trending/search/discover)"
    ;;
  096bd8d*)
    echo "feat: adicionar visualização detalhada de filmes e watchlist

Página de detalhes do filme:
- Exibição de poster, backdrop, título, sinopse
- Metadados (ano, duração, avaliação, gêneros)
- Grid de elenco com fotos dos atores
- Player de trailer do YouTube
- Toggle para adicionar/remover da watchlist
- Tratamento de erros 404

Sistema de Watchlist:
- Store Zustand com persistência em localStorage
- Tabela com ordenação (título, gênero, data, rating)
- Botões de ação (remover, ver detalhes)
- Estado vazio com mensagem amigável
- Testes unitários e de integração"
    ;;
  e40b5e2*)
    echo "feat: implementar sistema de temas claro/escuro

- Store Zustand para preferência de tema com persistência
- Componente ThemeToggle com ícones Sun/Moon
- Detecção automática de preferência do sistema
- Aplicação de classe dark ao documentElement
- Integração na Navbar"
    ;;
  c56062b*)
    echo "feat: criar navegação e layout responsivo

- Componente Navbar com links para Dashboard e Watchlist
- Menu hamburger para mobile
- Exibição de email do usuário e botão de logout
- Integração do ThemeToggle
- Layout ProtectedLayout aplicado a rotas autenticadas
- Indicador visual de rota ativa"
    ;;
  9ed4aea*)
    echo "feat: finalizar polimento e documentação completa

Melhorias de qualidade:
- Revisão de responsividade (mobile 375px, tablet 768px, desktop 1280px)
- Validação de skeleton loaders em todas as páginas
- Verificação de notificações toast para erros
- Estados vazios em dashboard e watchlist
- Scroll horizontal na tabela de watchlist
- Remoção de console.log (mantendo console.error para debug)
- Execução de testes com 93% de aprovação (54/58 passing)

Documentação:
- ARCHITECTURE.md detalhando FSD, decisões técnicas, estratégias de cache e autenticação
- INSTRUCTIONS.md com passo a passo de setup, API key TMDB e comandos
- .env.example com placeholders seguros
- Revisão final de código TypeScript sem erros"
    ;;
  ea41de2*)
    echo "docs: traduzir documentação para português

Tradução completa de ARCHITECTURE.md e INSTRUCTIONS.md para português brasileiro, melhorando acessibilidade para desenvolvedores brasileiros"
    ;;
  *)
    echo "$MSG"
    ;;
esac
' -- --all
