// pages/index/index.js
const { generatePrompt } = require('../../utils/llm');
const { generateImage, downloadAndSaveImage } = require('../../utils/image');

Page({
  data: {
    userInput: '',
    autosize: {
      minHeight: 160,
      maxHeight: 320
    },
    generating: false,
    loading: false,
    loadingText: '正在生成提示词...',
    generatedPrompt: '',
    imageUrl: '',
    downloading: false,
    active: 0
  },

  /**
   * 文本输入变化
   */
  onInputChange(event) {
    this.setData({
      userInput: event.detail
    });
  },

  /**
   * 生成图像
   */
  async onGenerate() {
    const { userInput } = this.data;
    const app = getApp();

    if (!userInput.trim()) {
      wx.showToast({
        title: '请输入文本',
        icon: 'none'
      });
      return;
    }

    // 检查配置
    const config = app.globalData.apiConfig;
    if (!config.llm.apiKey || !config.image.apiKey) {
      wx.showModal({
        title: '提示',
        content: '请先在设置页面配置API密钥',
        showCancel: false,
        success: () => {
          wx.redirectTo({
            url: '/pages/settings/settings'
          });
        }
      });
      return;
    }

    this.setData({
      generating: true,
      loading: true,
      loadingText: '正在生成提示词...',
      imageUrl: '',
      generatedPrompt: ''
    });

    try {
      // 第一步: 生成提示词
      wx.showLoading({
        title: '生成提示词中...',
        mask: true
      });

      const prompt = await generatePrompt(userInput, config.llm);

      this.setData({
        generatedPrompt: prompt,
        loadingText: '正在生成图像...'
      });

      wx.hideLoading();
      wx.showLoading({
        title: '生成图像中...',
        mask: true
      });

      // 第二步: 生成图像
      const imageUrl = await generateImage(prompt, config.image);

      this.setData({
        imageUrl,
        generating: false,
        loading: false
      });

      wx.hideLoading();
      wx.showToast({
        title: '生成成功',
        icon: 'success'
      });

    } catch (err) {
      console.error('生成失败:', err);
      this.setData({
        generating: false,
        loading: false
      });
      wx.hideLoading();

      wx.showModal({
        title: '生成失败',
        content: err.message || '生成过程中出现错误,请重试',
        showCancel: false
      });
    }
  },

  /**
   * 预览图片
   */
  onPreviewImage() {
    const { imageUrl } = this.data;
    wx.previewImage({
      urls: [imageUrl],
      current: imageUrl
    });
  },

  /**
   * 下载图片
   */
  async onDownload() {
    const { imageUrl } = this.data;

    if (!imageUrl) {
      return;
    }

    this.setData({
      downloading: true
    });

    try {
      await downloadAndSaveImage(imageUrl);
      wx.showToast({
        title: '已保存到相册',
        icon: 'success'
      });
    } catch (err) {
      console.error('下载失败:', err);
      wx.showToast({
        title: '下载失败',
        icon: 'none'
      });
    } finally {
      this.setData({
        downloading: false
      });
    }
  },

  /**
   * 重新生成
   */
  onRetry() {
    this.setData({
      imageUrl: '',
      generatedPrompt: ''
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
