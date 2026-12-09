import type {
  LlmChatChunk,
  LlmChatOptions,
  LlmChatResult,
  LlmMessage,
  LlmProvider,
} from '@fsiaonma/elpis/dist/ai/llm/llm.interface';

const LOCAL_REPLY = '[local] 内网自部署模型返回';

/**
 * 模拟「内网自部署」这一类扩展：不连本机端口、不发 HTTP，回答固定。
 */
export class LocalProvider implements LlmProvider {
  readonly name = 'local';

  async chat(
    _messages: LlmMessage[],
    _options: LlmChatOptions,
  ): Promise<LlmChatResult> {
    return { content: LOCAL_REPLY, model: this.name };
  }

  async *stream(
    _messages: LlmMessage[],
    _options: LlmChatOptions,
  ): AsyncGenerator<LlmChatChunk> {
    for (const char of LOCAL_REPLY) {
      yield { content: char };
    }
  }
}

export default LocalProvider;
