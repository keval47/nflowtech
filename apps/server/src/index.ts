import { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import { PrismaClient } from '@prisma/client';
import { Server } from 'socket.io';
import { authRoutes } from './routes/auth';

export class App {
  private fastify = require('fastify')({ logger: true });
  private prisma = new PrismaClient();
  private io: Server | null = null;

  async start(port: number = 3001) {
    await this.fastify.register(cors);
    await this.fastify.register(jwt, {
      secret: process.env.JWT_SECRET || 'fallback-secret-change-me'
    });

    this.io = new Server(this.fastify.server, {
      cors: { origin: '*' }
    });

    this.fastify.decorate('prisma', this.prisma);
    this.fastify.decorate('io', this.io);

    await this.fastify.register(authRoutes, { prefix: '/api/auth' });

    this.fastify.get('/health', async () => ({ status: 'ok' }));

    await this.fastify.listen({ port, host: '0.0.0.0' });
    console.log(`Server running on port ${port}`);
  }
}

if (require.main === module) {
  new App().start();
}
