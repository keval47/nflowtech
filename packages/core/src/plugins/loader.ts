import fs from 'fs';
import path from 'path';
export class PluginLoader {
  constructor(private dir: string = './plugins') {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  }
  async savePlugin(name: string, code: string) {
    fs.writeFileSync(path.join(this.dir, `${name}.ts`), code);
  }
}
