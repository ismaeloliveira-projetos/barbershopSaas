This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### 1. Instalar dependências

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# Database (OBRIGATÓRIO)
DATABASE_URL="postgresql://user:password@localhost:5432/aparatus?schema=public"

# Google OAuth (opcional - necessário para autenticação)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# Stripe (opcional - necessário para pagamentos)
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=""

# App URL (opcional - necessário para redirects)
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# OpenAI (opcional - necessário para chat com IA)
OPENAI_API_KEY=""
```

**Importante:** Você precisa configurar um banco de dados PostgreSQL e atualizar o `DATABASE_URL` com suas credenciais.

### 3. Configurar o banco de dados

Após configurar o PostgreSQL, execute as migrações:

```bash
npx prisma migrate dev
```

Para popular o banco com dados iniciais:

```bash
npx prisma db seed
```

### 4. Executar o servidor de desenvolvimento

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
