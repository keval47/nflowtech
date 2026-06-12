export class AgentNode {
  async execute(input: any) { return { content: 'Agent response' }; }
}
export class InterventionNode {
  async execute(input: any) { return { status: 'Awaiting approval' }; }
}
