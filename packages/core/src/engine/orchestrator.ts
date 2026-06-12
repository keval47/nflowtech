import { EventEmitter } from 'events';
import { Agent, Workflow, WorkflowRun } from '@prisma/client';
import { AgentNode, InterventionNode, BaseNode } from './nodes';

export class Orchestrator extends EventEmitter {
  private nodes: Map<string, BaseNode> = new Map();

  constructor(private prisma: any) {
    super();
    this.nodes.set('agent', new AgentNode());
    this.nodes.set('intervention', new InterventionNode());
  }

  async runWorkflow(workflowId: string, input: any) {
    const workflow = await this.prisma.workflow.findUnique({
      where: { id: workflowId }
    });

    if (!workflow) throw new Error('Workflow not found');

    const run = await this.prisma.workflowRun.create({
      data: {
        workflowId,
        status: 'RUNNING',
        state: JSON.stringify({ current: null, results: {}, input }),
      }
    });

    this.executeRun(run.id).catch(console.error);
    return run.id;
  }

  private async executeRun(runId: string) {
    const run = await this.prisma.workflowRun.findUnique({
      where: { id: runId },
      include: { workflow: true }
    });

    const definition = JSON.parse(run.workflow.definition);
    const { nodes, edges } = definition;

    // This is a simplified BFS/DFS traversal for the workflow
    // In a production engine, we'd handle branching, parallel, and loops.
    let currentNode = nodes.find((n: any) => n.type === 'input');

    while (currentNode) {
      this.emit('node:start', { runId, nodeId: currentNode.id });

      const handler = this.nodes.get(currentNode.type) || this.nodes.get('agent');
      const result = await (handler as any).execute(run.state, {
        emit: (event: string, data: any) => this.emit(event, { runId, ...data }),
        prisma: this.prisma
      });

      // Update state
      await this.prisma.workflowRun.update({
        where: { id: runId },
        data: {
          state: JSON.stringify({ ...JSON.parse(run.state), [currentNode.id]: result })
        }
      });

      this.emit('node:end', { runId, nodeId: currentNode.id, result });

      // Find next node
      const edge = edges.find((e: any) => e.source === currentNode.id);
      currentNode = edge ? nodes.find((n: any) => n.id === edge.target) : null;
    }

    await this.prisma.workflowRun.update({
      where: { id: runId },
      data: { status: 'COMPLETED' }
    });
  }
}
