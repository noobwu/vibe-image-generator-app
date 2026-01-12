// utils/llm.js
const { request } = require('./request');

/**
 * 调用LLM API生成提示词
 */
function generatePrompt(userInput, config, retryCount = 3) {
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
          "messages": [
            {
              "role": "system",
              "content": config.systemPrompt
            },
            {
              "role": "user",
              "content": userInput
            }
          ],
          "stream": false,
          "max_tokens": 512,
          "enable_thinking": false
        }
      };

      request({
        url: config.apiUrl,
        method: 'POST',
        data: options.body,
        headers: options.headers,
        timeout: 60000
      })
        .then(response => {
          if (response && response.choices && response.choices[0] && response.choices[0].message) {
            resolve(response.choices[0].message.content.trim());
          } else {
            throw new Error('API返回数据格式错误');
          }
        })
        .catch(err => {
          console.error(`生成提示词失败 (尝试 ${attempt}/${retryCount}):`, err);
          if (attempt < retryCount) {
            console.log('重试中...');
            setTimeout(() => attemptRequest(attempt + 1), 2000);
          } else {
            reject(err);
          }
        });
    };

    attemptRequest(1);
  });
}

module.exports = {
  generatePrompt
};
