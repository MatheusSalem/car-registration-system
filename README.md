# Cadastro de Carros

Sistema simples de cadastro de veículos (modelo, fabricante, ano), com login por senha e banco de dados online.

Stack: Next.js 16 (App Router) + Supabase (Postgres + Auth) + Vercel.

## 1. Criar o projeto no Supabase

1. Crie uma conta gratuita em [supabase.com](https://supabase.com) e crie um novo projeto.
2. Em **Project Settings > API Keys**, copie a **Project URL** e a **publishable key** (`sb_publishable_...`).
3. Em **Database > SQL Editor**, cole e rode o conteúdo de [`supabase/schema.sql`](supabase/schema.sql) — isso cria a tabela `cars` e as regras de segurança (cada usuário só vê os próprios carros).
4. Em **Authentication > Providers**, confirme que **Email** está habilitado (é o padrão).
   - Opcional: em **Authentication > Settings**, desative "Confirm email" se quiser testar sem precisar confirmar o e-mail de cadastro.

## 2. Configurar variáveis de ambiente

Copie o arquivo de exemplo e preencha com os valores do passo anterior:

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_sua-chave
```

> A **secret key** (`sb_secret_...`) do projeto não é usada neste app — ela bypassa as regras de segurança (RLS) e só deveria existir em serviços de backend/admin, nunca em variáveis `NEXT_PUBLIC_*` nem no navegador.

## 3. Rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) — você será redirecionado para `/login`. Crie uma conta em "Criar conta" e depois faça login.

## 4. Hospedar (deploy)

1. Suba este projeto para um repositório no GitHub.
2. Em [vercel.com](https://vercel.com), importe o repositório.
3. Em **Environment Variables**, adicione `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` com os mesmos valores do `.env.local`.
4. Deploy. A cada push no repositório, a Vercel gera um novo deploy automaticamente.

## 5. Manter o banco de dados

- O Postgres é totalmente gerenciado pelo Supabase — não é preciso administrar servidor, aplicar patches ou fazer backup manual.
- Plano gratuito: banco de até 500 MB e até 50.000 usuários autenticados por mês.
- Projetos gratuitos inativos por 7 dias são pausados automaticamente; basta reativar no painel do Supabase quando isso ocorrer.
- Para alterar a estrutura do banco depois (ex.: novo campo), edite/adicione um script em `supabase/` e rode no SQL Editor do projeto.

## Estrutura

- `src/app/login`, `src/app/signup` — autenticação por e-mail/senha (Supabase Auth).
- `src/app/cars` — página protegida com CRUD de carros (modelo, fabricante, ano).
- `src/proxy.ts` — protege as rotas: redireciona para `/login` quem não está autenticado.
- `supabase/schema.sql` — schema da tabela `cars` e políticas de acesso (RLS).
