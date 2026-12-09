import type {
  LlmChatChunk,
  LlmChatOptions,
  LlmChatResult,
  LlmMessage,
  LlmProvider,
} from '@fsiaonma/elpis/dist/ai/llm/llm.interface';

/** DashScope 原生协议请求形状（与 OpenAI 兼容协议的差异对照）。 */
export interface DashscopeNativeRequest {
  model: string;
  input: {
    messages: LlmMessage[];
  };
  parameters: {
    result_format: 'message';
    stream?: boolean;
  };
}

/** DashScope 原生协议非流式响应形状。 */
export interface DashscopeNativeResponse {
  output?: {
    choices?: Array<{
      message?: {
        role?: string;
        content?: string;
      };
    }>;
  };
  usage?: Record<string, number>;
}

/** DashScope 原生协议流式响应形状。 */
export interface DashscopeNativeStreamChunk {
  output?: {
    choices?: Array<{
      message?: {
        content?: string;
      };
    }>;
  };
}

/**
 * 原生协议对照标本：只保留请求 / 响应的形状与映射，本节不发起任何请求。
 */
export class DashscopeNativeProvider implements LlmProvider {
  readonly name = 'dashscope-native';

  buildRequest(
    messages: LlmMessage[],
    options: LlmChatOptions,
    stream = false,
  ): DashscopeNativeRequest {
    const request: DashscopeNativeRequest = {
      model: options.model,
      input: { messages },
      parameters: { result_format: 'message' },
    };
    if (stream) {
      request.parameters.stream = true;
    }
    return request;
  }

  toResult(response: DashscopeNativeResponse): LlmChatResult {
    return {
      content: response.output?.choices?.[0]?.message?.content ?? '',
    };
  }

  toChunk(chunk: DashscopeNativeStreamChunk): LlmChatChunk {
    return {
      content: chunk.output?.choices?.[0]?.message?.content ?? '',
    };
  }

  async chat(
    _messages: LlmMessage[],
    _options: LlmChatOptions,
  ): Promise<LlmChatResult> {
    throw new Error('dashscope-native 是原生协议对照标本，本节不发起请求');
  }

  async *stream(
    _messages: LlmMessage[],
    _options: LlmChatOptions,
  ): AsyncGenerator<LlmChatChunk> {
    throw new Error('dashscope-native 是原生协议对照标本，本节不发起请求');
  }
}

export default DashscopeNativeProvider;
