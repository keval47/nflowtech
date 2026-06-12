import * as lancedb from '@lancedb/lancedb';
import { pipeline } from '@xenova/transformers';

export class LongTermMemory {
  private db: any;
  private table: any;
  private embedder: any;

  constructor(private uri: string = './data/lancedb') {}

  async init() {
    this.db = await lancedb.connect(this.uri);
    this.embedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
  }

  async addMemory(agentId: string, text: string, metadata: any = {}) {
    const output = await this.embedder(text, { pooling: 'mean', normalize: true });
    const vector = Array.from(output.data);

    if (!(await this.db.tableNames()).includes('memories')) {
      this.table = await this.db.createTable('memories', [
        { vector, text, agentId, ...metadata }
      ]);
    } else {
      this.table = await this.db.openTable('memories');
      await this.table.add([{ vector, text, agentId, ...metadata }]);
    }
  }

  async search(text: string, limit: number = 5) {
    const output = await this.embedder(text, { pooling: 'mean', normalize: true });
    const vector = Array.from(output.data);

    if (!this.table) this.table = await this.db.openTable('memories');
    return await this.table.search(vector).limit(limit).execute();
  }
}
