// utils/image.js
const { request } = require('./request');

/**
 * 调用图像生成API
 */
function generateImage(prompt, config, retryCount = 3) {
  return new Promise((resolve, reject) => {
    const attemptRequest = (attempt) => {
      const options = {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${config.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: {
          "model": config.model,
          "prompt": prompt
        }
      };

      request({
        url: config.apiUrl,
        method: 'POST',
        data: options.body,
        headers: options.headers,
        timeout: 120000
      })
        .then(response => {
          if (response && response.images && response.images[0] && response.images[0].url) {
            resolve(response.images[0].url);
          } else {
            throw new Error('API返回数据格式错误');
          }
        })
        .catch(err => {
          console.error(`生成图像失败 (尝试 ${attempt}/${retryCount}):`, err);
          if (attempt < retryCount) {
            console.log('重试中...');
            setTimeout(() => attemptRequest(attempt + 1), 3000);
          } else {
            reject(err);
          }
        });
    };

    attemptRequest(1);
  });
}

/**
 * 下载并保存图片
 */
function downloadAndSaveImage(imageUrl) {
  return new Promise((resolve, reject) => {
    wx.downloadFile({
      url: imageUrl,
      success: (res) => {
        if (res.statusCode === 200) {
          const tempFilePath = res.tempFilePath;
          wx.saveImageToPhotosAlbum({
            filePath: tempFilePath,
            success: () => {
              resolve({ success: true });
            },
            fail: (err) => {
              // 用户未授权
              if (err.errMsg.includes('auth')) {
                wx.showModal({
                  title: '提示',
                  content: '需要您授权保存相册',
                  success: (modalRes) => {
                    if (modalRes.confirm) {
                      wx.openSetting();
                    }
                  }
                });
              }
              reject(err);
            }
          });
        } else {
          reject(new Error('下载失败'));
        }
      },
      fail: reject
    });
  });
}

module.exports = {
  generateImage,
  downloadAndSaveImage
};
