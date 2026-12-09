![](https://cdn.hackclub.com/01a259a7-7d38-7fe9-a3c8-7122cffc8c7c/chore(env)_%20add%20.env.example-2.png)
<br/><br/>
A fast, minimal starter for building backend APIs with Bun, Elysia, Prisma (PostgreSQL), and Redis. Clone it, set your environment variables, and start building endpoints.

## Tech Stack
 
| Layer       | Tool                      |
| ----------- | ------------------------- |
| Runtime     | Bun                       |
| Framework   | Elysia                    |
| Database    | PostgreSQL + Prisma       |
| Cache       | Redis (ioredis)           |
| Validation  | Zod                       |
| Logging     | Pino                      |
| Language    | TypeScript                |

## Getting Started
## Clone the repository
```
git clone https://github.com/CodingWithHardik/api-starter.git
cd api-starter
```
### Install dependencies 
```
bun install
```
### Configure environment variables
```
NODE_ENV=development
PORT=3000
HOSTNAME=localhost
FRONTEND_URL=http://localhost:5173
DOCS_URL=http://localhost:3000/docs
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_USERNAME=
REDIS_PASSWORD=
GLOBAL_RATE_LIMIT_WINDOW=1
GLOBAL_RATE_LIMIT_SIZE=100
```
### Set up the database
```
bunx --bun prisma d migrate 
```
### Start the dev server
```
bun run dev
```
### Start the production server
```
bun run start
```