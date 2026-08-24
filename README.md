# Nuxt + Nest integration

Example application using Nuxt 4 as the SSR frontend and NestJS 11 as the API.

## Requirements

- Node.js 22.21.x (defined in `.nvmrc`)
- npm 11.19.x

```bash
nvm install 22.21.0
nvm use 22.21.0
npm install
```

## Development

The main command starts both processes with hot reload:

```bash
npm run dev
```

- Nuxt: http://localhost:3000
- Nest API: http://localhost:4000/api
- Nuxt proxies `/api/**` to Nest, allowing the browser to use a single origin.

They can also be started separately:

```bash
npm run dev:client
npm run dev:server
```

## Validation

```bash
npm run typecheck
npm test
npm run build
```

## Production

```bash
npm run build
npm start
```

Nuxt generates `.output/` and Nest generates `dist/server/`. On a production
platform, they can also run as independent services using
`npm run start:client` and `npm run start:server`.

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `API_PORT` | `4000` | Port used by the Nest API |
| `NUXT_API_TARGET` | `http://localhost:4000` | Target for Nuxt's `/api` proxy; set at build time |

Example:

```bash
NUXT_API_TARGET=http://api:4000 npm run build
```
