// functions/src/index.ts
import { onRequest } from 'firebase-functions/v2/https';
import { createApp } from './app';

// Express アプリを作成
const app = createApp();

// v2 の onRequest にそのまま渡す
export const api = onRequest(app);
