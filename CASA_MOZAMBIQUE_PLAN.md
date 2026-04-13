# Casa Mozambique — Plano de Arquitetura e Implementação

> Documento de referência para implementação com Claude Code.
> Migração de WordPress + Houzez → Next.js 15 + TypeScript + PostgreSQL.

---

## 1. Visão geral do projeto

### O que é
Portal imobiliário líder em Moçambique (casamozambique.co.mz) com ~2132 imóveis ativos, múltiplas agências, 6 tipos de utilizador. Migração completa de WordPress + Houzez + Elementor para stack moderno.

### Objetivos
- Performance: Lighthouse mobile >85 (atual ~35-50)
- SEO: Preservar rankings com 301 redirects, melhorar com structured data
- GEO: Otimizar para respostas de IA (Generative Engine Optimization)
- Segurança: Eliminar superfície de ataque de plugins WordPress
- DX: Deploy automático via Git, type-safety total

### Stack escolhido

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| Framework | Next.js (App Router) | 15.x |
| UI | React + TypeScript | 19.x / 5.x |
| ORM | Prisma | 6.x |
| Base de dados | PostgreSQL (Supabase) | 16 |
| Auth | NextAuth.js | 5.x (Auth.js) |
| Storage | Cloudflare R2 | - |
| Search | Meilisearch | 1.x |
| Styling | Tailwind CSS | 4.x |
| Validação | Zod | 3.x |
| Deploy | Vercel | - |

---

## 2. Estrutura de pastas

```
casa-mozambique/
├── prisma/
│   ├── schema.prisma          # Schema da base de dados
│   ├── seed.ts                # Script de seed inicial
│   └── migrations/            # Migrações Prisma
│
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── layout.tsx         # Root layout (metadata, fonts, providers)
│   │   ├── page.tsx           # Homepage
│   │   ├── globals.css        # Estilos globais + Tailwind
│   │   │
│   │   ├── (auth)/            # Grupo de rotas de auth
│   │   │   ├── login/page.tsx
│   │   │   ├── registo/page.tsx
│   │   │   └── recuperar/page.tsx
│   │   │
│   │   ├── imoveis/           # Listagem e detalhe de imóveis
│   │   │   ├── page.tsx                          # /imoveis — listagem com filtros
│   │   │   ├── [slug]/page.tsx                   # /imoveis/[slug] — detalhe
│   │   │   ├── [cidade]/page.tsx                 # /imoveis/maputo — por cidade
│   │   │   └── [cidade]/[bairro]/page.tsx        # /imoveis/maputo/polana
│   │   │
│   │   ├── agencias/          # Páginas de agências
│   │   │   ├── page.tsx                          # /agencias — listagem
│   │   │   └── [slug]/page.tsx                   # /agencias/duma-imobiliaria-lda
│   │   │
│   │   ├── empreendimentos/   # Empreendimentos
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   │
│   │   ├── criar-anuncio/     # Criação de anúncio (protegida)
│   │   │   └── page.tsx
│   │   │
│   │   ├── painel/            # Dashboard do utilizador (protegida)
│   │   │   ├── page.tsx                          # Overview
│   │   │   ├── meus-imoveis/page.tsx
│   │   │   ├── favoritos/page.tsx
│   │   │   └── perfil/page.tsx
│   │   │
│   │   ├── sobre/page.tsx
│   │   ├── faq/page.tsx
│   │   ├── contactos/page.tsx
│   │   └── termos/page.tsx
│   │   │
│   │   ├── api/               # API Routes
│   │   │   ├── auth/[...nextauth]/route.ts
│   │   │   ├── search/route.ts                   # Proxy para Meilisearch
│   │   │   ├── upload/route.ts                   # Upload de imagens → R2
│   │   │   ├── properties/route.ts               # CRUD imóveis
│   │   │   └── contact/route.ts                  # Formulário de contacto
│   │   │
│   │   ├── sitemap.ts         # Sitemap dinâmico
│   │   └── robots.ts          # robots.txt dinâmico
│   │
│   ├── components/            # Componentes React
│   │   ├── ui/                # Componentes base (Button, Input, Modal, etc.)
│   │   ├── layout/            # Header, Footer, Sidebar, MobileNav
│   │   ├── property/          # PropertyCard, PropertyGallery, PropertyMap
│   │   ├── search/            # SearchBar, SearchFilters, SearchResults
│   │   ├── agency/            # AgencyCard, AgencyProfile
│   │   └── forms/             # PropertyForm, ContactForm, LoginForm
│   │
│   ├── lib/                   # Lógica partilhada
│   │   ├── db.ts              # Prisma client singleton
│   │   ├── auth.ts            # Configuração NextAuth
│   │   ├── r2.ts              # Cliente Cloudflare R2 (upload/delete)
│   │   ├── meilisearch.ts     # Cliente Meilisearch
│   │   ├── utils.ts           # Helpers (formatPrice, slugify, etc.)
│   │   └── validators.ts      # Schemas Zod partilhados
│   │
│   ├── hooks/                 # Custom hooks
│   │   ├── use-search.ts      # Hook de pesquisa com debounce
│   │   ├── use-favorites.ts   # Gestão de favoritos
│   │   └── use-media-upload.ts
│   │
│   ├── types/                 # TypeScript types
│   │   ├── property.ts
│   │   ├── agency.ts
│   │   └── user.ts
│   │
│   └── config/                # Configurações
│       ├── site.ts            # Metadata, URLs, contactos
│       ├── navigation.ts      # Menu items
│       └── locations.ts       # Cidades, bairros, mapeamentos
│
├── scripts/                   # Scripts de migração
│   ├── migrate/
│   │   ├── 01-extract.ts      # Extrair dados do WP REST API
│   │   ├── 02-transform.ts    # Transformar e validar com Zod
│   │   ├── 03-media.ts        # Migrar imagens para R2
│   │   ├── 04-seed.ts         # Seed PostgreSQL + index Meilisearch
│   │   └── 05-validate.ts     # Validação pós-migração
│   └── generate-redirects.ts  # Gerar mapa de redirects
│
├── public/
│   ├── images/                # Imagens estáticas (logo, icons)
│   └── fonts/                 # Fontes locais se necessário
│
├── next.config.ts             # Config Next.js + redirects
├── tailwind.config.ts
├── tsconfig.json
├── .env.local                 # Variáveis de ambiente (não commitar)
├── .env.example               # Template de variáveis
├── middleware.ts              # Auth guard + rate limiting + redirects dinâmicos
└── package.json
```

---

## 3. Schema da base de dados (Prisma)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================
// ENUMS
// ============================================

enum UserRole {
  BUYER        // Comprador
  SELLER       // Vendedor
  OWNER        // Proprietário
  AGENT        // Agente individual
  AGENCY       // Conta de agência
  MANAGER      // Gerente/Admin
}

enum PropertyStatus {
  RENT         // Arrendar
  SALE         // Vender
}

enum PropertyType {
  APARTMENT    // Apartamento
  HOUSE        // Moradia
  VILLA        // Vivenda
  TOWNHOUSE    // Geminada
  LAND         // Terreno
  FARM         // Quinta
  OFFICE       // Escritório
  SHOP         // Loja
  WAREHOUSE    // Armazém
  BUILDING     // Edifício
  COMMERCIAL   // Comercial (genérico)
  OTHER        // Dependência, etc.
}

enum Currency {
  MZN          // Metical moçambicano
  USD          // Dólar americano
}

enum ListingTier {
  STANDARD     // Anúncio normal
  FEATURED     // Destaque
  PREMIUM      // Premium (badge + destaque)
}

// ============================================
// USERS & AUTH
// ============================================

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  emailVerified DateTime?
  passwordHash  String?
  name          String?
  phone         String?
  image         String?   // URL avatar
  role          UserRole  @default(BUYER)
  isActive      Boolean   @default(true)

  // Relações
  agency        Agency?   @relation("AgencyMembers", fields: [agencyId], references: [id])
  agencyId      String?
  ownedAgency   Agency?   @relation("AgencyOwner")
  properties    Property[]
  favorites     Favorite[]
  accounts      Account[]
  sessions      Session[]

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  @@index([email])
  @@index([role])
}

// NextAuth.js required models
model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?
  user              User    @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}

// ============================================
// AGENCIES
// ============================================

model Agency {
  id          String    @id @default(cuid())
  name        String
  slug        String    @unique
  description String?   @db.Text
  logo        String?   // URL no R2
  cover       String?   // URL imagem de capa
  address     String?
  phone       String?
  phoneAlt    String?
  email       String?
  website     String?
  whatsapp    String?

  // Tier (premium, standard)
  isPremium   Boolean   @default(false)

  // Relações
  owner       User?     @relation("AgencyOwner", fields: [ownerId], references: [id])
  ownerId     String?   @unique
  members     User[]    @relation("AgencyMembers")
  properties  Property[]

  // WP migration ref
  wpId        Int?      @unique

  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@index([slug])
}

// ============================================
// PROPERTIES (IMÓVEIS)
// ============================================

model Property {
  id            String         @id @default(cuid())
  title         String
  slug          String         @unique
  description   String?        @db.Text

  // Classificação
  status        PropertyStatus
  type          PropertyType
  tier          ListingTier    @default(STANDARD)

  // Preço
  price         Int            // Em centavos (ex: 15000000 = MT150.000,00)
  currency      Currency       @default(MZN)

  // Características
  bedrooms      Int?
  bathrooms     Int?
  area          Float?         // m²
  yearBuilt     Int?

  // Localização
  address       String?
  cityId        String
  city          City           @relation(fields: [cityId], references: [id])
  neighborhoodId String?
  neighborhood  Neighborhood?  @relation(fields: [neighborhoodId], references: [id])
  latitude      Float?
  longitude     Float?

  // Media
  images        PropertyImage[]
  featuredImage String?        // URL da imagem principal no R2

  // Features/amenities
  features      PropertyFeature[]

  // Relações
  userId        String
  user          User           @relation(fields: [userId], references: [id])
  agencyId      String?
  agency        Agency?        @relation(fields: [agencyId], references: [id])
  favorites     Favorite[]

  // SEO
  metaTitle       String?
  metaDescription String?

  // Flags
  isPublished   Boolean        @default(true)
  isFeatured    Boolean        @default(false)
  isVerified    Boolean        @default(false)

  // Contadores
  viewCount     Int            @default(0)

  // WP migration ref
  wpId          Int?           @unique
  wpSlug        String?        // Slug original do WP para redirects

  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt

  @@index([slug])
  @@index([status])
  @@index([type])
  @@index([cityId])
  @@index([neighborhoodId])
  @@index([price])
  @@index([isFeatured])
  @@index([isPublished])
  @@index([createdAt])
  @@index([status, type, cityId])     // Composite para filtros comuns
  @@index([status, isFeatured])       // Para homepage featured
}

model PropertyImage {
  id         String   @id @default(cuid())
  url        String   // URL no R2
  alt        String?
  order      Int      @default(0)
  width      Int?
  height     Int?
  propertyId String
  property   Property @relation(fields: [propertyId], references: [id], onDelete: Cascade)

  @@index([propertyId])
  @@index([propertyId, order])
}

model PropertyFeature {
  id         String   @id @default(cuid())
  name       String   // ex: "Piscina", "Ar Condicionado", "Garagem"
  propertyId String
  property   Property @relation(fields: [propertyId], references: [id], onDelete: Cascade)

  @@index([propertyId])
  @@index([name])
}

// ============================================
// LOCATIONS
// ============================================

model City {
  id            String         @id @default(cuid())
  name          String
  slug          String         @unique
  province      String?        // Maputo Province, etc.
  description   String?        @db.Text  // Conteúdo SEO sobre a cidade
  image         String?
  latitude      Float?
  longitude     Float?
  properties    Property[]
  neighborhoods Neighborhood[]

  @@index([slug])
}

model Neighborhood {
  id          String     @id @default(cuid())
  name        String
  slug        String     @unique
  description String?    @db.Text  // Conteúdo SEO sobre o bairro
  image       String?
  cityId      String
  city        City       @relation(fields: [cityId], references: [id])
  properties  Property[]

  @@index([slug])
  @@index([cityId])
}

// ============================================
// USER INTERACTIONS
// ============================================

model Favorite {
  id         String   @id @default(cuid())
  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  propertyId String
  property   Property @relation(fields: [propertyId], references: [id], onDelete: Cascade)
  createdAt  DateTime @default(now())

  @@unique([userId, propertyId])
  @@index([userId])
}

// ============================================
// CONTENT
// ============================================

model Page {
  id        String   @id @default(cuid())
  title     String
  slug      String   @unique
  content   String   @db.Text
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

## 4. Variáveis de ambiente

```bash
# .env.example

# Database
DATABASE_URL="postgresql://user:password@host:5432/casamozambique?sslmode=require"

# NextAuth
NEXTAUTH_URL="https://casamozambique.co.mz"
NEXTAUTH_SECRET="gerar-com-openssl-rand-base64-32"

# OAuth Providers
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
FACEBOOK_CLIENT_ID=""
FACEBOOK_CLIENT_SECRET=""

# Cloudflare R2
R2_ACCOUNT_ID=""
R2_ACCESS_KEY_ID=""
R2_SECRET_ACCESS_KEY=""
R2_BUCKET_NAME="casa-mozambique"
R2_PUBLIC_URL="https://cdn.casamozambique.co.mz"

# Meilisearch
MEILISEARCH_HOST="http://localhost:7700"
MEILISEARCH_API_KEY=""

# Email (Resend or similar)
RESEND_API_KEY=""
EMAIL_FROM="noreply@casamozambique.co.mz"

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_KEY=""

# Analytics
NEXT_PUBLIC_GA_ID=""

# WhatsApp contact
NEXT_PUBLIC_WHATSAPP_NUMBER="+244935629280"
```

---

## 5. Plano de trabalho faseado

### FASE 1 — Fundação (Semanas 1-2)

> Objetivo: Projeto funcional com routing, DB, auth e layout base.

#### Sprint 1.1 — Setup do projeto

```
Tarefas para Claude Code:

1. Inicializar projeto Next.js 15 com TypeScript e Tailwind CSS 4
   - npx create-next-app@latest casa-mozambique --typescript --tailwind --app --src-dir
   - Configurar tsconfig.json com path aliases (@/*)
   - Instalar dependências core:
     npm install prisma @prisma/client next-auth@beta zod
     npm install @aws-sdk/client-s3 meilisearch
     npm install -D @types/node

2. Configurar Prisma
   - Copiar o schema acima para prisma/schema.prisma
   - npx prisma generate
   - npx prisma db push (para desenvolvimento)
   - Criar src/lib/db.ts com singleton pattern

3. Criar estrutura de pastas
   - Seguir a árvore de pastas definida na secção 2
   - Criar ficheiros placeholder para cada rota

4. Configurar ESLint + Prettier
   - Regras strict para TypeScript
   - Import ordering automático
```

#### Sprint 1.2 — Layout e navegação

```
Tarefas para Claude Code:

1. Root layout (src/app/layout.tsx)
   - Metadata global (título, descrição, Open Graph)
   - Fontes: carregar via next/font (sugestão: Plus Jakarta Sans)
   - Providers: SessionProvider (NextAuth), ThemeProvider
   - Estrutura: Header + main + Footer

2. Header component
   - Logo Casa Mozambique
   - Navegação: Home, Imóveis, Agências, Empreendimentos, Sobre, FAQ, Contactos
   - Botões: "Inserir Imóvel" (CTA), Login/Registo
   - Mobile: hamburger menu com slide-in
   - Sticky on scroll

3. Footer component
   - 4 colunas: Descobrir (cidades), Tipos de Imóvel, Contactos, Sobre
   - Link WhatsApp
   - Copyright

4. Criar componentes UI base
   - Button (variants: primary, secondary, outline, ghost)
   - Input, Select, Textarea
   - Card, Badge, Modal
   - Skeleton loader
   - Toast/notification system
```

#### Sprint 1.3 — Autenticação

```
Tarefas para Claude Code:

1. Configurar NextAuth.js v5 (src/lib/auth.ts)
   - Providers: Credentials (email/password), Google, Facebook
   - Adapter: Prisma adapter
   - Callbacks: session (incluir role e agencyId)
   - Pages custom: /login, /registo

2. Middleware de auth (middleware.ts)
   - Rotas protegidas: /painel/*, /criar-anuncio
   - Role-based access:
     - /painel/meus-imoveis → AGENT, AGENCY, OWNER, SELLER
     - /criar-anuncio → AGENT, AGENCY, OWNER, SELLER
     - (admin futuro) → MANAGER
   - Rate limiting: 100 req/min por IP

3. Páginas de auth
   - /login — form email/password + botões social
   - /registo — form com seleção de tipo de conta (6 roles)
   - /recuperar — reset de password via email

4. Server actions para auth
   - registerUser (com hash bcrypt)
   - Validação Zod em todos os inputs
```

---

### FASE 2 — Core funcional (Semanas 3-5)

> Objetivo: Homepage, listagem, detalhe de imóvel, pesquisa.

#### Sprint 2.1 — Homepage

```
Tarefas para Claude Code:

1. Hero section
   - Título: "Descubra a sua casa em Moçambique"
   - Tabs: Arrendar / Vender
   - Barra de pesquisa com:
     - Select: Tipo de imóvel (dropdown com categorias)
     - Select: Localização (cidades + bairros agrupados)
     - Select: Tipologia (T1-T10)
     - Select: Preço máximo (ranges predefinidos MZN e USD)
     - Botão "Procurar"

2. Secção "Anúncios em destaque"
   - Carousel horizontal de PropertyCards (featured + premium)
   - Server component: query Prisma onde isFeatured=true
   - Limite 10, ordenados por updatedAt desc

3. Secção "Categorias"
   - Grid de cards: Moradia (552), Apartamento (1372), Escritório (22), Loja (33)
   - Cada card com contagem dinâmica via Prisma count
   - Link para /imoveis?tipo=X

4. Secção "Cidades"
   - Cards com imagem de fundo: Maputo, Polana, Costa do Sol, Mapulene
   - Contagem de imóveis por cidade
   - Link para /imoveis/[cidade]

5. Secção "Motivos para anunciar"
   - 3 cards com ícones e texto
   - Estático, sem DB

6. Secção "Imprensa"
   - Logos e citações (estático)
```

#### Sprint 2.2 — Listagem de imóveis

```
Tarefas para Claude Code:

1. Página /imoveis (src/app/imoveis/page.tsx)
   - Server component com searchParams
   - Filtros na sidebar (mobile: bottom sheet):
     - Estado: Arrendar / Vender
     - Tipo de imóvel (checkboxes)
     - Cidade (select)
     - Bairro (select dinâmico baseado na cidade)
     - Tipologia min-max
     - Preço min-max (range slider)
     - Moeda: MZN / USD
     - Features: checkboxes (Piscina, Garagem, etc.)
   - Ordenação: Mais recente, Preço asc/desc, Destaque primeiro
   - Paginação server-side (12 por página)
   - Vista: grid / lista (toggle)
   - Contagem total: "2132 Imóveis"

2. PropertyCard component
   - Imagem principal com lazy loading (next/image)
   - Badge: "Destaque" / "Premium"
   - Badge: "Arrendar" / "Vender"
   - Preço formatado (MT150.000,00 ou $2,500.00)
   - Título, localização
   - Ícones: quartos, casas de banho, tipo
   - Logo da agência + nome
   - Tempo relativo: "1 hora atrás"
   - Botão favorito (heart toggle)
   - Link para detalhe

3. Query Prisma otimizada
   - Usar where dinâmico com filtros dos searchParams
   - Include: images (limit 1), agency, city, neighborhood
   - Paginação: skip/take
   - Contagem total separada para mostrar "X imóveis"

4. URL state
   - Filtros refletidos na URL: /imoveis?estado=arrendar&tipo=apartamento&cidade=maputo
   - Preservar filtros em navegação back/forward
   - Canonical URLs para SEO
```

#### Sprint 2.3 — Detalhe do imóvel

```
Tarefas para Claude Code:

1. Página /imoveis/[slug] (src/app/imoveis/[slug]/page.tsx)
   - generateMetadata dinâmico (título, descrição, OG image)
   - Structured data JSON-LD: RealEstateListing schema
   - Breadcrumb: Casa > Moradia > Arrendar: Moradia T5 no Triunfo Velho

2. Galeria de imagens
   - Grid principal + thumbnails
   - Lightbox fullscreen com swipe
   - Lazy loading, blur placeholder
   - next/image com sizes responsivos

3. Informação do imóvel
   - Título + preço
   - Badges: estado, tipo, destaque
   - Tabs: Descrição | Morada | Detalhes | Funcionalidades | Contacto
   - Tabela de detalhes: quartos, WC, área, ano
   - Lista de features: piscina, garagem, etc.
   - Mapa Google (se coords disponíveis)

4. Sidebar: contacto do agente
   - Avatar + nome da agência
   - Botões: WhatsApp (abrir chat), Telefone, Email
   - Formulário de contacto inline
   - "Publicado há X horas"

5. Secção "Anúncios semelhantes"
   - Query: mesmo tipo + mesma cidade + preço similar
   - Grid de 4 PropertyCards

6. Botões de partilha
   - WhatsApp, Facebook, Twitter, LinkedIn, Email
   - Copiar link

7. Incrementar viewCount
   - Server action ou API route, com debounce para evitar spam
```

#### Sprint 2.4 — Pesquisa com Meilisearch

```
Tarefas para Claude Code:

1. Setup Meilisearch (src/lib/meilisearch.ts)
   - Cliente com host + API key
   - Index "properties" com configuração:
     - searchableAttributes: ["title", "description", "address", "city", "neighborhood"]
     - filterableAttributes: ["status", "type", "citySlug", "neighborhoodSlug",
                               "bedrooms", "price", "currency", "features", "isFeatured"]
     - sortableAttributes: ["price", "createdAt"]
     - typoTolerance: enabled (importante para nomes moçambicanos)

2. API route de pesquisa (src/app/api/search/route.ts)
   - GET /api/search?q=polana&status=rent&type=apartment&beds=3
   - Proxy seguro para Meilisearch (nunca expor chave admin ao client)
   - Rate limiting: 30 req/min por IP

3. Sincronização Prisma → Meilisearch
   - Após criar/atualizar/eliminar imóvel: atualizar index
   - Script de reindexação total: scripts/reindex-search.ts

4. SearchBar component
   - Input com autocomplete/suggestions
   - Debounce 300ms
   - Resultados instantâneos em dropdown
   - Navegar para /imoveis com filtros aplicados
```

---

### FASE 3 — Funcionalidades secundárias (Semanas 5-7)

#### Sprint 3.1 — Agências

```
Tarefas para Claude Code:

1. /agencias — listagem de todas as agências
   - Cards com logo, nome, morada, telefone
   - Badge premium para agências premium
   - Contagem de imóveis por agência
   - Pesquisa por nome

2. /agencias/[slug] — perfil da agência
   - Header com logo, capa, info de contacto
   - Grid de imóveis da agência (reusando PropertyCard)
   - Paginação
   - Structured data: LocalBusiness schema
```

#### Sprint 3.2 — Criação de anúncios

```
Tarefas para Claude Code:

1. /criar-anuncio — formulário multi-step
   - Step 1: Tipo de imóvel + estado (arrendar/vender)
   - Step 2: Detalhes (título, descrição, preço, quartos, WC, área)
   - Step 3: Localização (cidade, bairro, morada, mapa para pin)
   - Step 4: Features (checkboxes)
   - Step 5: Imagens (drag-and-drop, max 20, upload para R2)
   - Step 6: Preview + publicar

2. Upload de imagens (src/lib/r2.ts)
   - Presigned URLs para upload direto do browser para R2
   - Validação: tipo MIME (jpeg/png/webp), max 5MB por imagem
   - Processamento server-side: resize para 3 tamanhos
   - Naming: /properties/{propertyId}/{uuid}.webp

3. Server actions
   - createProperty: validação Zod, criar em Prisma, indexar em Meilisearch
   - updateProperty: mesma lógica + verificação de ownership
   - deleteProperty: soft delete (isPublished=false) ou hard delete

4. Proteção
   - Middleware: apenas utilizadores autenticados com role adequado
   - Verificação de ownership em update/delete
```

#### Sprint 3.3 — Painel do utilizador

```
Tarefas para Claude Code:

1. /painel — dashboard
   - Stats: nº de imóveis, visualizações totais, favoritos recebidos
   - Últimos imóveis publicados
   - Ações rápidas

2. /painel/meus-imoveis
   - Tabela dos imóveis do utilizador
   - Status: publicado, rascunho, expirado
   - Ações: editar, despublicar, eliminar
   - Ordenação e filtros

3. /painel/favoritos
   - Grid de PropertyCards dos imóveis favoritos
   - Botão remover favorito

4. /painel/perfil
   - Editar nome, telefone, avatar
   - Alterar password
   - Para agências: editar info da agência
```

---

### FASE 4 — SEO, GEO e segurança (Semanas 7-9)

#### Sprint 4.1 — SEO técnico

```
Tarefas para Claude Code:

1. Metadata dinâmico em todas as páginas
   - generateMetadata() em cada page.tsx
   - Padrão títulos: "Arrendar: Apartamento T3 na Polana | Casa Mozambique"
   - Descrições que respondem a perguntas:
     "Apartamento T3 para arrendar na Polana, Maputo. 2 WC, ar condicionado,
      garagem. MT100.000/mês. Veja fotos e contacte a agência."

2. Structured Data (JSON-LD)
   - Imóvel: RealEstateListing + Product (preço)
   - Agência: LocalBusiness + RealEstateAgent
   - Páginas de cidade/bairro: Place + FAQPage
   - Breadcrumbs: BreadcrumbList
   - Homepage: WebSite + SearchAction
   - Implementar via componente <JsonLd data={...} />

3. Sitemap dinâmico (src/app/sitemap.ts)
   - Gerar URLs de todos os imóveis publicados
   - Incluir cidades, bairros, agências
   - Páginas estáticas
   - lastmod baseado em updatedAt
   - Prioridade: homepage 1.0, imóveis 0.8, cidades 0.7

4. robots.ts
   - Allow tudo excepto /painel, /api
   - Sitemap URL

5. Canonical URLs em todas as páginas

6. hreflang: pt-MZ
```

#### Sprint 4.2 — GEO (Generative Engine Optimization)

```
Tarefas para Claude Code:

1. Páginas de cidade (/imoveis/[cidade])
   - Conteúdo SEO/GEO sobre a cidade (descrição, info útil)
   - FAQ schema: "Quanto custa arrendar na Polana?"
   - Listagem filtrada de imóveis nessa cidade
   - Contagens por tipo de imóvel

2. Páginas de bairro (/imoveis/[cidade]/[bairro])
   - Conteúdo descritivo do bairro
   - Preços médios calculados dinamicamente
   - FAQ com perguntas locais
   - Mapa do bairro

3. Títulos e descrições otimizados para AI answers
   - Respostas diretas: "O preço médio de um T2 na Polana é MT85.000/mês"
   - Dados estruturados que AI engines podem extrair
```

#### Sprint 4.3 — Segurança

```
Tarefas para Claude Code:

1. Middleware de segurança (middleware.ts)
   - Rate limiting: por IP (100/min geral, 30/min auth, 10/min upload)
   - CSRF protection via NextAuth
   - Bloquear user-agents suspeitos

2. Headers de segurança (next.config.ts)
   - Content-Security-Policy
   - X-Content-Type-Options: nosniff
   - X-Frame-Options: DENY
   - Strict-Transport-Security
   - Referrer-Policy: strict-origin-when-cross-origin

3. Validação de inputs
   - Zod em TODOS os server actions e API routes
   - Sanitização de HTML em descrições (DOMPurify server-side)
   - Validação de uploads: MIME type real (não apenas extensão)

4. Auth hardening
   - Passwords: bcrypt com salt rounds 12
   - Session: JWT com expiração curta (1h) + refresh
   - Brute force: lockout após 5 tentativas
```

---

### FASE 5 — Migração e lançamento (Semanas 9-12)

#### Sprint 5.1 — Scripts de migração

```
Tarefas para Claude Code:

1. scripts/migrate/01-extract.ts
   - Conectar a https://casamozambique.co.mz/wp-json/wp/v2/
   - Extrair:
     - property (custom post type do Houzez): paginado, 100/page
     - houzez_agency
     - houzez_agent
     - Taxonomias: property_city, property_area (bairros),
                    property_type, property_status, property_feature
     - Media: wp/v2/media (para mapear IDs → URLs)
   - Guardar em data/raw/*.json

2. scripts/migrate/02-transform.ts
   - Ler JSONs raw
   - Mapear campos Houzez → Prisma:
     - fave_property_price → price (converter para centavos)
     - fave_property_bedrooms → bedrooms
     - fave_property_bathrooms → bathrooms
     - fave_property_size → area
     - fave_property_map_address → address
     - houzez_geolocation_lat → latitude
     - houzez_geolocation_long → longitude
     - property_city taxonomy → cityId (criar/match City)
     - property_area taxonomy → neighborhoodId
     - property_type taxonomy → PropertyType enum mapping
     - property_status taxonomy → PropertyStatus (arrendar→RENT, vender→SALE)
     - property_feature taxonomy → features array
     - fave_currency → currency (MZN/USD)
   - Normalizar: trim whitespace, validar coords, normalizar slugs
   - Validar com schemas Zod
   - Output: data/transformed/*.json + data/errors.json (registos falhados)

3. scripts/migrate/03-media.ts
   - Ler URLs de imagens de cada property
   - Download de wp-content/uploads/*
   - Para cada imagem:
     - Converter para WebP
     - Gerar 3 tamanhos: thumb (400w), medium (800w), full (1600w)
     - Upload para R2: /properties/{wpId}/{hash}.webp
   - Gerar data/media-map.json: { oldUrl: newUrl }
   - Progress bar + retry com backoff

4. scripts/migrate/04-seed.ts
   - Criar Cities e Neighborhoods primeiro
   - Criar Agencies
   - Criar Users (agentes com password temporária)
   - Criar Properties com relações
   - Criar PropertyImages com URLs do R2
   - Criar PropertyFeatures
   - Indexar tudo no Meilisearch
   - Output: contagens e comparação com original

5. scripts/migrate/05-validate.ts
   - Comparar contagens: WP properties vs DB properties
   - Verificar que todas as imagens no R2 são acessíveis (HEAD request)
   - Verificar que todos os slugs existem
   - Verificar relações: cada property tem city, images
   - Report: data/validation-report.json
```

#### Sprint 5.2 — Redirects

```
Tarefas para Claude Code:

1. scripts/generate-redirects.ts
   - Gerar mapa de redirects a partir dos dados migrados
   - Output: redirect-map.json

2. next.config.ts — redirects estáticos
   - /agencia/:slug → /agencias/:slug
   - /sobre-nos → /sobre
   - /tipo-imoveis/:type → /imoveis?tipo=:type
   - /estado/:status → /imoveis?estado=:status
   - /cidade/:city → /imoveis/:city
   - /bairro/:area → /imoveis/:city/:area (lookup city)
   - /wp-admin/* → 410 Gone
   - /wp-content/uploads/* → cdn.casamozambique.co.mz/*

3. middleware.ts — redirects dinâmicos
   - Carregar redirect-map.json
   - Fazer match de slugs antigos → novos
   - Trailing slash removal
   - Logging de 404s para monitorização
```

#### Sprint 5.3 — Cutover

```
Checklist para Claude Code ajudar a preparar:

1. Gerar sitemap.xml de produção e validar
2. Configurar Vercel: domínio custom, variáveis de ambiente, build settings
3. Testar build de produção: next build + análise de bundle size
4. Configurar headers de segurança
5. Testar lighthouse: target >85 mobile
6. Testar todos os redirects com script automatizado
7. Gerar robots.txt de produção
8. Preparar Google Search Console: propriedade para novo site
```

---

## 6. Mapeamento de dados WP Houzez → Prisma

### Custom fields do Houzez

| Campo WP (meta_key) | Campo Prisma | Transformação |
|---------------------|-------------|---------------|
| `fave_property_price` | `price` | Converter para Int centavos |
| `fave_currency` | `currency` | "MZN" ou "USD" → enum |
| `fave_property_bedrooms` | `bedrooms` | parseInt |
| `fave_property_bathrooms` | `bathrooms` | parseInt |
| `fave_property_size` | `area` | parseFloat |
| `fave_property_size_prefix` | — | Ignorar (sempre m²) |
| `fave_property_year` | `yearBuilt` | parseInt |
| `fave_property_map_address` | `address` | trim |
| `houzez_geolocation_lat` | `latitude` | parseFloat, validar -90..90 |
| `houzez_geolocation_long` | `longitude` | parseFloat, validar -180..180 |
| `fave_property_id` | `wpId` | parseInt |
| `post_title` | `title` | trim |
| `post_name` | `slug` | lowercase, normalizar |
| `post_content` | `description` | Strip Elementor shortcodes, sanitize HTML |
| `_thumbnail_id` | `featuredImage` | Lookup media URL → R2 URL |

### Taxonomias WP → Enums/Relations

| Taxonomia WP | Destino Prisma | Mapeamento |
|-------------|---------------|------------|
| `property_status` | `PropertyStatus` | "arrendar"→RENT, "vender"→SALE |
| `property_type` | `PropertyType` | "apartamento"→APARTMENT, "moradia"→HOUSE, etc. |
| `property_city` | `City` (relation) | Criar City se não existe, mapear por slug |
| `property_area` | `Neighborhood` (relation) | Criar Neighborhood, ligar a City |
| `property_feature` | `PropertyFeature` | Criar um registo por feature |
| `property_label` | `ListingTier` | "destaque"→FEATURED, "premium"→PREMIUM |

### Mapeamento de tipos de imóvel

```typescript
const PROPERTY_TYPE_MAP: Record<string, PropertyType> = {
  'apartamento': 'APARTMENT',
  'moradia': 'HOUSE',
  'vivenda': 'VILLA',
  'geminada': 'TOWNHOUSE',
  'terreno': 'LAND',
  'quinta': 'FARM',
  'escritorio': 'OFFICE',
  'loja': 'SHOP',
  'armazem': 'WAREHOUSE',
  'edificio': 'BUILDING',
  'comercial': 'COMMERCIAL',
  'dependencia': 'OTHER',
  'residencial': 'HOUSE',  // fallback genérico
};
```

---

## 7. Configuração de pesquisa (Meilisearch)

```typescript
// Configuração do index "properties"
const indexConfig = {
  searchableAttributes: [
    'title',
    'description',
    'address',
    'cityName',
    'neighborhoodName',
    'agencyName',
  ],
  filterableAttributes: [
    'status',        // RENT, SALE
    'type',          // APARTMENT, HOUSE, etc.
    'citySlug',
    'neighborhoodSlug',
    'bedrooms',
    'bathrooms',
    'price',
    'currency',
    'features',      // Array de strings
    'isFeatured',
    'isPublished',
    'tier',
  ],
  sortableAttributes: [
    'price',
    'createdAt',
    'viewCount',
  ],
  distinctAttribute: 'id',
  typoTolerance: {
    enabled: true,
    minWordSizeForTypos: {
      oneTypo: 4,
      twoTypos: 8,
    },
  },
  pagination: {
    maxTotalHits: 10000,
  },
};

// Documento indexado (desnormalizado para performance)
interface MeilisearchProperty {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: string;
  type: string;
  price: number;
  currency: string;
  bedrooms: number | null;
  bathrooms: number | null;
  area: number | null;
  address: string;
  cityName: string;
  citySlug: string;
  neighborhoodName: string;
  neighborhoodSlug: string;
  agencyName: string;
  agencySlug: string;
  featuredImage: string;
  features: string[];
  isFeatured: boolean;
  isPublished: boolean;
  tier: string;
  createdAt: number;     // timestamp para sort
  viewCount: number;
}
```

---

## 8. Redirects completos (next.config.ts)

```typescript
const redirects = async () => [
  // Agência singular → plural
  { source: '/agencia/:slug', destination: '/agencias/:slug', permanent: true },
  { source: '/agencia', destination: '/agencias', permanent: true },

  // Páginas estáticas renomeadas
  { source: '/sobre-nos', destination: '/sobre', permanent: true },

  // Taxonomias WP → query params
  { source: '/tipo-imoveis/apartamento', destination: '/imoveis?tipo=apartamento', permanent: true },
  { source: '/tipo-imoveis/moradia', destination: '/imoveis?tipo=moradia', permanent: true },
  { source: '/tipo-imoveis/vivenda', destination: '/imoveis?tipo=vivenda', permanent: true },
  { source: '/tipo-imoveis/geminada', destination: '/imoveis?tipo=geminada', permanent: true },
  { source: '/tipo-imoveis/terreno', destination: '/imoveis?tipo=terreno', permanent: true },
  { source: '/tipo-imoveis/quinta', destination: '/imoveis?tipo=quinta', permanent: true },
  { source: '/tipo-imoveis/escritorio', destination: '/imoveis?tipo=escritorio', permanent: true },
  { source: '/tipo-imoveis/loja', destination: '/imoveis?tipo=loja', permanent: true },
  { source: '/tipo-imoveis/armazem', destination: '/imoveis?tipo=armazem', permanent: true },
  { source: '/tipo-imoveis/edificio', destination: '/imoveis?tipo=edificio', permanent: true },
  { source: '/tipo-imoveis/comercial', destination: '/imoveis?tipo=comercial', permanent: true },
  { source: '/tipo-imoveis/residencial', destination: '/imoveis?tipo=residencial', permanent: true },

  // Categorias pai
  { source: '/tipo-imoveis/:path*', destination: '/imoveis', permanent: true },

  // Estados
  { source: '/estado/arrendar', destination: '/imoveis?estado=arrendar', permanent: true },
  { source: '/estado/vender', destination: '/imoveis?estado=vender', permanent: true },

  // Cidades → rotas novas
  { source: '/cidade/maputo-cidade', destination: '/imoveis/maputo', permanent: true },
  { source: '/cidade/cidade-matola', destination: '/imoveis/matola', permanent: true },
  { source: '/cidade/boane', destination: '/imoveis/boane', permanent: true },
  { source: '/cidade/marracuene', destination: '/imoveis/marracuene', permanent: true },
  { source: '/cidade/magude', destination: '/imoveis/magude', permanent: true },
  { source: '/cidade/manhica', destination: '/imoveis/manhica', permanent: true },
  { source: '/cidade/matutuine', destination: '/imoveis/matutuine', permanent: true },
  { source: '/cidade/moamba', destination: '/imoveis/moamba', permanent: true },
  { source: '/cidade/namaacha', destination: '/imoveis/namaacha', permanent: true },
  { source: '/cidade/:slug', destination: '/imoveis/:slug', permanent: true },

  // Bairros → rotas novas (precisam de lookup de cidade)
  // Estes serão tratados no middleware para mapear bairro → cidade/bairro
  { source: '/bairro/:slug', destination: '/imoveis?bairro=:slug', permanent: true },

  // Labels
  { source: '/label/:slug', destination: '/imoveis', permanent: true },

  // Agentes
  { source: '/agente/:slug', destination: '/agencias', permanent: true },

  // WP pages que já não existem
  { source: '/favorite-properties', destination: '/painel/favoritos', permanent: true },
  { source: '/criar-anuncio', destination: '/criar-anuncio', permanent: false }, // Mantém

  // WP admin e feeds — Gone
  { source: '/wp-admin/:path*', destination: '/404', permanent: true },
  { source: '/wp-login.php', destination: '/login', permanent: true },
  { source: '/feed/:path*', destination: '/', permanent: true },
  { source: '/wp-json/:path*', destination: '/404', permanent: true },

  // Trailing slash removal
  { source: '/:path+/', destination: '/:path+', permanent: true },
];
```

---

## 9. Como usar este documento com Claude Code

### Início de sessão

Ao abrir o Claude Code no diretório do projeto, começa com:

```
Estou a trabalhar no portal imobiliário Casa Mozambique.
Consulta o ficheiro CASA_MOZAMBIQUE_PLAN.md na raiz do projeto
para contexto completo da arquitetura.

Hoje quero trabalhar no [Sprint X.X — Nome do Sprint].
```

### Pedir implementação

```
Implementa o Sprint 2.2 — Listagem de imóveis.
Segue a estrutura de pastas e o schema Prisma definidos no plano.
Começa pelo componente PropertyCard.
```

### Pedir revisão

```
Revê o ficheiro src/app/imoveis/page.tsx.
Verifica se segue o plano de arquitetura do CASA_MOZAMBIQUE_PLAN.md,
especialmente os filtros, paginação e SEO.
```

### Pedir migração

```
Implementa o script 01-extract.ts do Sprint 5.1.
O WP REST API está em https://casamozambique.co.mz/wp-json/wp/v2/.
Segue o mapeamento de campos da secção 6 do plano.
```

---

## 10. Estimativa de custos mensais

| Serviço | Custo mensal |
|---------|-------------|
| Vercel Pro (1 seat) | $20 |
| Supabase Pro (PostgreSQL) | $25 |
| Cloudflare R2 (~30GB) | ~$5 |
| Meilisearch (self-hosted) | $0 |
| Domínio .co.mz | ~$3 |
| **Total** | **~$53/mês** |

---

*Documento gerado em Abril 2026. Atualizar conforme o projeto avança.*
