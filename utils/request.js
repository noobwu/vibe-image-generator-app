// utils/request.js

/**
 * 封装网络请求
 */
function request(options) {
  return new Promise((resolve, reject) => {
    const {
      url,
      method = 'POST',
      data = {},
      headers = {},
      timeout = 60000
    } = options;

    wx.request({
      url,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...headers
      },
      timeout,
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          reject(new Error(`请求失败: ${res.statusCode}`));
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}

module.exports = {
  request
};
