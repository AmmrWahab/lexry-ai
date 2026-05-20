import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import apiRouter from './server/routes/api.js';
import { connectDB } from './server/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // 1. JSON and URLencoded Parsers
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Print system branding logo and load DB connection
  console.log(`
  ===========================================
    🤖 LEXRY FULL-STACK AI AGENT ENTERPRISE   
  ===========================================
  `);
  
  // Connect database in background
  connectDB().catch(err => {
    console.error('Database connection error on start:', err);
  });

  // 2. Mount API Routes first
  app.use('/api', apiRouter);

  // 3. Vite development middleware / production static server
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('💻 Vite dev server middleware mounted.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('🚀 Serving built production client assets.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🛰️  Host Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
