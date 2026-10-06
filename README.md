<h1 align="center">Game Vault</h1>

Game Vault é um catálogo pessoal de videogames e um organizador de coleção.
Explore e filtre jogos, acompanhe os títulos da sua biblioteca, registre seu progresso e suas avaliações e consulte estatísticas da coleção no painel.

> [!Caution]
> Este projeto pessoal tem fins de estudo, testes e portfólio. **Não deve ser utilizado em produção.**

### Funcionalidades

- **Catálogo de jogos:** Consulte informações sobre os jogos, como data de lançamento, desenvolvedora, categorias, plataformas, descrição, etc.
- **Busca e filtros:** Pesquise no catálogo e refine os resultados por categoria e plataforma.
- **Biblioteca pessoal:** Adicione jogos à sua coleção, marque-os como concluídos ou remova-os da biblioteca.
- **Avaliações de jogos:** Avalie os jogos da sua biblioteca considerando nota geral, jogabilidade, visuais, áudio e narrativa.
- **Painel da coleção:** Consulte o total de jogos, os títulos concluídos e a distribuição por categoria.
- **Gerenciamento do catálogo:** Administradores com e-mail verificado podem gerenciar jogos, categorias e plataformas.
- **Contas e perfis:** Crie uma conta, entre, verifique seu e-mail e atualize suas informações de perfil e foto.

### Tecnologias

- **Backend:** PHP 8.5, Laravel 13
- **Frontend:** React 19, TypeScript
- **Estilos e assets:** Tailwind CSS
- **Serviços locais:** MySQL 8.4 e MinIO (armazenamento de arquivos compatível com S3)

### Roadmap

- Mídias dos jogos (imagens e vídeos)
- Autenticação de dois fatores (2FA)
- Importação de dados de jogos
- Métricas mais completas no painel
- Gamificação e conquistas
- Mais...

### Como começar

#### Requisitos

- Docker e Docker Compose
- Git

A aplicação, o banco de dados e o armazenamento de objetos local são executados em contêineres. Na primeira inicialização, o contêiner da aplicação instala as dependências do Composer e do npm caso os diretórios correspondentes não existam.

#### Executar localmente

```bash
git clone https://github.com/vineokubara/game-vault.git
cd game-vault
cp .env.example .env
docker compose up --build -d
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate
```

Acesse [http://localhost:8000](http://localhost:8000). O Vite fica disponível na porta 5173 para o desenvolvimento do frontend. O console local do MinIO fica em [http://localhost:9001](http://localhost:9001); antes de enviar imagens de jogos, crie o bucket definido por `AWS_BUCKET` no arquivo `.env`.

Para acompanhar os logs da aplicação e do Vite:

```bash
docker compose logs -f app
```

Para parar os serviços:

```bash
docker compose down
```

O arquivo do Compose contém credenciais de desenvolvimento e destina-se apenas ao desenvolvimento local. Substitua-as e configure valores seguros antes de qualquer implantação.

### Desenvolvimento

Execute a suíte de testes dentro do contêiner da aplicação:

```bash
docker compose exec app php artisan test
```

Gere o build dos assets do frontend:

```bash
docker compose exec app npm run build
```

---

**English version**

Game Vault is a personal video game catalog and collection tracker. Browse and
filter a catalog of games, keep track of the titles in your library, record
completion and ratings, and review collection statistics from your dashboard.

> [!CAUTION]
> This personal project is for study, testing, and portfolio purposes only. **Not intended for production.**

## Features

- **Game catalog:** Browse game details, release dates, developers, categories, platforms, descriptions, etc.
- **Search and filters:** Search the catalog and narrow results by category and platform.
- **Personal library:** Add games to your collection, mark them as finished, and remove them when your collection changes.
- **Game ratings:** Rate games in your library across overall, gameplay, visuals, audio, and narrative.
- **Collection dashboard:** View library totals, completed games, and a category breakdown.
- **Catalog management:** Verified administrators can manage games, categories, and platforms.
- **Accounts and profiles:** Register, sign in, verify email, and update profile information and avatars.

## Technologies

- **Backend:** PHP 8.5, Laravel 13
- **Frontend:** React 19, TypeScript
- **Styling and assets:** Tailwind CSS
- **Local services:** MySQL 8.4, MinIO (S3-compatible file storage)

## Roadmap

- Game media (images and videos)
- 2FA
- Game data import
- Better dashboard metrics
- Gamification/achievements
- more...

## Getting started

### Requirements

- Docker and Docker Compose
- Git

The application, database, and local object storage run in containers. The application container installs Composer and npm dependencies on its first start if their directories are missing.

### Run locally

```bash
git clone https://github.com/vineokubara/game-vault.git
cd game-vault
cp .env.example .env
docker compose up --build -d
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate
```

Open [http://localhost:8000](http://localhost:8000). Vite is available on port
5173 for frontend development. MinIO's local console is available at
[http://localhost:9001](http://localhost:9001); create the bucket configured by
`AWS_BUCKET` in `.env` before uploading game images.

To follow application and Vite logs:

```bash
docker compose logs -f app
```

To stop the services:

```bash
docker compose down
```

The Compose file contains development credentials and is intended for local development only. Replace them and configure secure production settings before deploying.

## Development

Run the test suite inside the application container:

```bash
docker compose exec app php artisan test
```

Build the frontend assets:

```bash
docker compose exec app npm run build
```
