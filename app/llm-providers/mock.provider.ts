import type {
  LlmChatChunk,
  LlmChatOptions,
  LlmChatResult,
  LlmMessage,
  LlmProvider,
} from '@fsiaonma/elpis/dist/ai/llm/llm.interface';

const MOCK_REPLY = '[mock] 固定回复：离线占位回答';

/**
 * 断网 / Eval 复现用的 provider：不发起任何 HTTP 请求，回答固定。
 */
export class MockProvider implements LlmProvider {
  readonly name = 'mock';

  async chat(
    _messages: LlmMessage[],
    _options: LlmChatOptions,
  ): Promise<LlmChatResult> {
    return { content: MOCK_REPLY, model: this.name };
  }

  async *stream(
    _messages: LlmMessage[],
    _options: LlmChatOptions,
  ): AsyncGenerator<LlmChatChunk> {
    for (const char of MOCK_REPLY) {
      yield { content: char };
    }
  }
}

export default MockProvider;
