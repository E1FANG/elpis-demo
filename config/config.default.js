module.exports = {
  name: 'elpis-demo',
  jwtSecreKey: 'b87e4ac8215ca7283f5f8a82452d7e6a',
  // 数据库配置
  db: {
    client: 'mysql2',
    connection: {
      host: 'localhost',
      port: '3306',
      database: 'zteam',
      user: 'root',
      password: 'Sam@123456'
    },
    pool: {
      min: 5,
      max: 20
    }
  },
  apiSignVerify: {
    whiteList: [
      '/api/auth/logout'
    ]
  },
  // ai.llm 形状的唯一真源；default / local / beta / prod 四份配置沿用同一结构
  ai: {
    llm: {
      default: 'deepseek',
      models: {
        qwen: {
          provider: 'openai-compatible',
          baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
          model: 'qwen-plus',
          apiKey: 'xxxx'
        },
        deepseek: {
          provider: 'openai-compatible',
          baseURL: 'https://api.deepseek.com/v1',
          model: 'deepseek-chat',
          apiKey: 'xxx'
        },
        mock: {
          use: require('../dist/llm-providers/mock.provider').MockProvider
        },
        local: {
          use: require('../dist/llm-providers/local.provider').LocalProvider
        }
      }
    }
  }
}