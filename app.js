// app.js
App({
  globalData: {
    apiConfig: {
      llm: {
        apiUrl: 'https://api.siliconflow.cn/v1/chat/completions',
        apiKey: '',
        model: 'Qwen/Qwen3-8B',
        systemPrompt: '你是专业的封面设计师,把用户的输入,转化为一张专业的封面图的文本描述提示词,直接输出提示词给我:\nthe image ……'
      },
      image: {
        apiUrl: 'https://api.siliconflow.cn/v1/images/generations',
        apiKey: '',
        model: 'Kwai-Kolors/Kolors'
      }
    }
  },

  onLaunch() {
    // 从本地存储加载配置
    this.loadConfig();
  },

  loadConfig() {
    try {
      const savedConfig = wx.getStorageSync('apiConfig');
      if (savedConfig) {
        this.globalData.apiConfig = savedConfig;
      }
    } catch (e) {
      console.error('加载配置失败:', e);
    }
  },

  saveConfig() {
    try {
      wx.setStorageSync('apiConfig', this.globalData.apiConfig);
    } catch (e) {
      console.error('保存配置失败:', e);
    }
  }
})
