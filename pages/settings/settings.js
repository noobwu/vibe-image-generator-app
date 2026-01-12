// pages/settings/settings.js
const { request } = require('../../utils/request');

const defaultConfig = {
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
};

Page({
  data: {
    llm: {
      apiUrl: '',
      apiKey: '',
      model: '',
      systemPrompt: ''
    },
    image: {
      apiUrl: '',
      apiKey: '',
      model: ''
    },
    autosize: {
      minHeight: 200,
      maxHeight: 400
    },
    showLlmKey: false,
    showImageKey: false,
    testingLlm: false,
    testingImage: false,
    active: 1
  },

  onLoad() {
    this.loadConfig();
  },

  /**
   * 加载配置
   */
  loadConfig() {
    const app = getApp();
    const config = app.globalData.apiConfig;

    this.setData({
      llm: {
        apiUrl: config.llm.apiUrl,
        apiKey: config.llm.apiKey,
        model: config.llm.model,
        systemPrompt: config.llm.systemPrompt
      },
      image: {
        apiUrl: config.image.apiUrl,
        apiKey: config.image.apiKey,
        model: config.image.model
      }
    });
  },

  /**
   * LLM配置变化
   */
  onLlmUrlChange(event) {
    this.setData({
      'llm.apiUrl': event.detail
    });
  },

  onLlmKeyChange(event) {
    this.setData({
      'llm.apiKey': event.detail
    });
  },

  onLlmModelChange(event) {
    this.setData({
      'llm.model': event.detail
    });
  },

  onSystemPromptChange(event) {
    this.setData({
      'llm.systemPrompt': event.detail
    });
  },

  toggleLlmKey() {
    this.setData({
      showLlmKey: !this.data.showLlmKey
    });
  },

  /**
   * 图像配置变化
   */
  onImageUrlChange(event) {
    this.setData({
      'image.apiUrl': event.detail
    });
  },

  onImageKeyChange(event) {
    this.setData({
      'image.apiKey': event.detail
    });
  },

  onImageModelChange(event) {
    this.setData({
      'image.model': event.detail
    });
  },

  toggleImageKey() {
    this.setData({
      showImageKey: !this.data.showImageKey
    });
  },

  /**
   * 测试LLM连接
   */
  async testLlmConnection() {
    const { llm } = this.data;

    if (!llm.apiKey) {
      wx.showToast({
        title: '请先输入API密钥',
        icon: 'none'
      });
      return;
    }

    this.setData({
      testingLlm: true
    });

    try {
      await request({
        url: llm.apiUrl,
        method: 'POST',
        data: {
          model: llm.model,
          messages: [
            {
              role: 'user',
              content: 'test'
            }
          ],
          max_tokens: 10
        },
        headers: {
          'Authorization': `Bearer ${llm.apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      });

      wx.showToast({
        title: '连接成功',
        icon: 'success'
      });
    } catch (err) {
      console.error('测试失败:', err);
      wx.showModal({
        title: '连接失败',
        content: err.message || '请检查API地址和密钥是否正确',
        showCancel: false
      });
    } finally {
      this.setData({
        testingLlm: false
      });
    }
  },

  /**
   * 测试图像生成连接
   */
  async testImageConnection() {
    const { image } = this.data;

    if (!image.apiKey) {
      wx.showToast({
        title: '请先输入API密钥',
        icon: 'none'
      });
      return;
    }

    this.setData({
      testingImage: true
    });

    try {
      await request({
        url: image.apiUrl,
        method: 'POST',
        data: {
          model: image.model,
          prompt: 'test'
        },
        headers: {
          'Authorization': `Bearer ${image.apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 60000
      });

      wx.showToast({
        title: '连接成功',
        icon: 'success'
      });
    } catch (err) {
      console.error('测试失败:', err);
      wx.showModal({
        title: '连接失败',
        content: err.message || '请检查API地址和密钥是否正确',
        showCancel: false
      });
    } finally {
      this.setData({
        testingImage: false
      });
    }
  },

  /**
   * 保存配置
   */
  onSave() {
    const { llm, image } = this.data;

    if (!llm.apiKey || !image.apiKey) {
      wx.showModal({
        title: '提示',
        content: '请输入API密钥',
        showCancel: false
      });
      return;
    }

    const app = getApp();
    app.globalData.apiConfig = {
      llm,
      image
    };
    app.saveConfig();

    wx.showToast({
      title: '保存成功',
      icon: 'success'
    });
  },

  /**
   * 重置配置
   */
  onReset() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重置为默认配置吗?',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            llm: defaultConfig.llm,
            image: defaultConfig.image
          });
          wx.showToast({
            title: '已重置',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * TabBar切换
   */
  onChange(event) {
    this.setData({
      active: event.detail
    });
    wx.redirectTo({
      url: event.detail === 0 ? '/pages/index/index' : '/pages/settings/settings'
    });
  }
});
