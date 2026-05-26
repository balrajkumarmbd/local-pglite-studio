# local-pglite-studio

A simple node script that spins up a local web server to let you run PostgreSQL queries right in your browser! It uses `@electric-sql/pglite` (WASM Postgres) so you don't even need Docker or a real DB installed.

## Usage

```bash
node bin/index.js
```
This will start a server on port 3000 and open your browser automatically.
