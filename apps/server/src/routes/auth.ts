export async function authRoutes(fastify: any) {
  fastify.post('/login', async (request: any, reply: any) => {
    const { username, password } = request.body;
    if (username === 'admin' && password === (process.env.ADMIN_PASSWORD || 'admin')) {
      const token = fastify.jwt.sign({ username, role: 'admin' });
      return { token };
    }
    return reply.status(401).send({ message: 'Unauthorized' });
  });
}
