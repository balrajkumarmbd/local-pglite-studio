#!/usr/bin/env node
import express from 'express';
import chalk from 'chalk';
import open from 'open';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Local PGLite Studio</title>
      <style>
        body { font-family: sans-serif; padding: 20px; background: #f0f2f5; }
        #query { width: 100%; height: 100px; padding: 10px; font-family: monospace; font-size: 14px; }
        #run { margin-top: 10px; padding: 10px 20px; background: #007bff; color: white; border: none; cursor: pointer; border-radius: 4px; }
        #run:hover { background: #0056b3; }
        #results { margin-top: 20px; background: white; padding: 15px; border-radius: 5px; min-height: 100px; white-space: pre-wrap; font-family: monospace;}
      </style>
    </head>
    <body>
      <h1>Local PGLite Studio</h1>
      <p>Test Postgres queries in-browser (WASM) without Docker! Powered by PGLite.</p>
      <textarea id="query">CREATE TABLE users (id SERIAL PRIMARY KEY, name TEXT);
INSERT INTO users (name) VALUES ('Alice'), ('Bob');
SELECT * FROM users;</textarea><br/>
      <button id="run">Run Query</button>
      <div id="results">Waiting for queries...</div>

      <script type="module">
        import { PGlite } from 'https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/index.js';
        
        let pg;
        async function init() {
          try {
            pg = new PGlite();
            document.getElementById('results').textContent = 'PGlite initialized and ready!';
          } catch(e) {
            document.getElementById('results').textContent = 'Error initializing PGLite: ' + e.message;
          }
        }
        init();

        document.getElementById('run').addEventListener('click', async () => {
          const query = document.getElementById('query').value;
          const resDiv = document.getElementById('results');
          if (!pg) {
            resDiv.textContent = 'PGlite not ready yet.';
            return;
          }
          try {
            resDiv.textContent = 'Running...';
            // Simple split by semicolon for multiple statements support
            const statements = query.split(';').filter(q => q.trim().length > 0);
            let lastResult = null;
            for (let stmt of statements) {
                lastResult = await pg.query(stmt);
            }
            resDiv.textContent = JSON.stringify(lastResult ? lastResult.rows : [], null, 2);
          } catch (e) {
            resDiv.textContent = 'Error: ' + e.message;
          }
        });
      </script>
    </body>
    </html>
  `);
});

app.listen(PORT, async () => {
  console.log(chalk.green(`Starting Local PGLite Studio on http://localhost:${PORT}`));
  try {
    await open(`http://localhost:${PORT}`);
  } catch (e) {}
});
