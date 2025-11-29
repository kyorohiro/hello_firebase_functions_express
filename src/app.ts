// functions/src/app.ts
import express from 'express';

export const createApp = () => {
  const app = express();

  app.use(express.json());

  app.get('/hello', (req, res) => {
    res.json({ message: 'Hello from Express on v2!' });
  });

   app.get('/world', (req, res) => {
    res.json({ message: 'World from Express on v2!' });
  });
  return app;
};

