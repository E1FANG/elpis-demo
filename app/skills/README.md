# app/skills

业务 skill 目录。框架按约定扫描注册，这里只放 skill 本身，不写注册代码。

## 文件约定

- 文件名：`*.skill.ts`
- 默认导出一个 `SkillDefinition`
- 类型从 `@fsiaonma/elpis` 引：

  ```ts
  import type { SkillContext, SkillDefinition } from '@fsiaonma/elpis';
  ```

- `execute(input, ctx)` 的两个参数必须显式标注类型（`input: unknown`、`ctx: SkillContext`），
  否则 `tsc` 在 `noImplicitAny` 下报 TS7006
- 编译产物：`dist/skills/*.js`，与 `dist/modules` 同一套心智

## 示例

见 `example.skill.ts`，复制改名后填写真实实现。
