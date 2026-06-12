# nflowtech 🚀

A production-ready multi-agent orchestration platform that runs entirely on your local machine.

## Features
- **Custom Hybrid Engine**: State-machine + Event-driven orchestration with full state persistence.
- **Visual Workflow Builder**: Built with React Flow for drag-and-drop agent pipelines.
- **Local Long-term Memory**: In-process vector database using LanceDB and local embeddings (Transformers.js).
- **First-class MCP Support**: Model Context Protocol integration for dynamic tool discovery.
- **OpenRouter Primary**: Native support for OpenRouter with cost and token tracking.
- **Human-in-the-loop**: Built-in intervention nodes for manual approvals.
- **TS-based Plugins**: Create skills and tools in TypeScript that are dynamically loaded.

## 🛠 Tech Stack
- **Frontend**: Vite + React + Tailwind CSS + React Flow.
- **Backend**: Fastify + Prisma (SQLite) + Socket.io.
- **Core Engine**: Custom TypeScript runtime.
- **Memory**: LanceDB + Xenova/Transformers.js.

## 🚀 Quick Start

### Installation
Run the one-line installer:
```bash
sh install.sh
```

### Configuration
Create an `.env` file in `apps/server`:
```env
DATABASE_URL="file:./dev.db"
OPENROUTER_API_KEY="your-openrouter-key"
JWT_SECRET="secure-random-secret"
ADMIN_PASSWORD="your-secure-password"
```

### Running the Platform
```bash
npm run dev
```

## 📚 Documentation
- **Agents**: Configurable via the dashboard with system prompts, model selection, and memory scopes.
- **Workflows**: Visual graph-based automation supporting parallel execution and retries.
- **MCP Servers**: Register any MCP-compliant server (Stdio/SSE) to extend agent capabilities.
- **Skills & Tools**: Dynamic TS code generation and execution with full local machine access.

## License
MIT
