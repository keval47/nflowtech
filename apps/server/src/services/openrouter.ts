import axios from 'axios';
export class OpenRouterService {
  private apiKey: string;
  constructor(apiKey: string) { this.apiKey = apiKey; }
  async chat(params: any) {
    const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', params, {
      headers: { 'Authorization': `Bearer ${this.apiKey}` }
    });
    return response.data;
  }
}
