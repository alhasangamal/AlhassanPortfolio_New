import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleChat } from '../server/chat';

// Vercel serverless function: POST /api/chat
export const config = { maxDuration: 60 };

export default function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  return handleChat(req, res);
}
