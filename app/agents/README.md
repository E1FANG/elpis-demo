# app/agents

agent 声明目录。agent 是**纯声明**：只说用哪些 skill / tool 和 system prompt，不写执行逻辑。

## 文件约定

- 文件名：`*.agent.ts`
- 默认导出一个 `AgentDefinition`
- 类型从 `@fsiaonma/elpis` 引：

  ```ts
  import type { AgentDefinition } from '@fsiaonma/elpis';
  ```

- `skills` / `tools` 只写注册表里的名字，不含实现
- 编译产物：`dist/agents/*.js`

## 示例

见 `example.agent.ts`，复制改名后填写真实声明。
