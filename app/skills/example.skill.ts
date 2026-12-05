import type { SkillContext, SkillDefinition } from '@fsiaonma/elpis';

const exampleSkill: SkillDefinition = {
  name: 'example',
  description: '空壳示例：复制此文件后填写真实 skill',
  inputSchema: {
    type: 'object',
    properties: {},
  },
  async execute(input: unknown, ctx: SkillContext): Promise<unknown> {
    return undefined;
  },
};

export default exampleSkill;
