# 快速开始指南

## 前置条件

1. 安装 Node.js (建议 v14+)
2. 安装微信开发者工具: https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html
3. 注册微信小程序账号: https://mp.weixin.qq.com/
4. 获取 SiliconFlow API 密钥: https://cloud.siliconflow.cn/account/ak

## 安装步骤

### 第一步: 安装依赖

在项目根目录执行:
```bash
npm install
```

### 第二步: 构建npm包

1. 打开微信开发者工具
2. 导入本项目
3. 点击菜单栏 **工具** -> **构建 npm**
4. 等待构建完成,会生成 `miniprogram_npm` 目录

### 第三步: 配置AppID

1. 在微信开发者工具中,点击右上角"详情"
2. 在"基本信息"中填入你的小程序AppID
3. 或者在 `project.config.json` 中修改 `"appid"` 字段

### 第四步: 添加TabBar图标 (重要!)

小程序的TabBar需要4个图标文件,请按以下步骤添加:

#### 方案1: 下载Vant官方示例图标(推荐)

1. 访问 Vant WeApp 官方示例项目
2. 下载以下4个图标文件:
   - icon-home.png (首页未选中)
   - icon-home-active.png (首页选中)
   - icon-setting.png (设置未选中)
   - icon-setting-active.png (设置选中)

3. 将图标文件放到项目的 `images` 目录下

#### 方案2: 自定义图标

1. 使用在线图标工具制作图标 (如: iconfont.cn)
2. 图标尺寸建议 81x81px
3. 保存为PNG格式
4. 放到项目的 `images` 目录下

### 第五步: 配置API密钥

1. 在小程序中切换到"设置"标签页
2. 配置 **LLM API**:
   - API地址: `https://api.siliconflow.cn/v1/chat/completions`
   - API密钥: 你的SiliconFlow API密钥
   - 模型: `Qwen/Qwen3-8B` (或 `deepseek-ai/DeepSeek-V3`)
   - 系统提示词: 使用默认或自定义

3. 配置 **图像生成API**:
   - API地址: `https://api.siliconflow.cn/v1/images/generations`
   - API密钥: 你的SiliconFlow API密钥
   - 模型: `Kwai-Kolors/Kolors` 或 `black-forest-labs/FLUX.1-dev`

4. 点击"测试连接"按钮验证配置是否正确
5. 点击"保存配置"保存设置

### 第六步: 配置服务器域名

1. 登录微信公众平台: https://mp.weixin.qq.com/
2. 进入 **开发** -> **开发管理** -> **开发设置** -> **服务器域名**
3. 在 **request合法域名** 中添加:
   ```
   https://api.siliconflow.cn
   ```
4. 在 **uploadFile合法域名** 中添加:
   ```
   https://api.siliconflow.cn
   ```
5. 在 **downloadFile合法域名** 中添加:
   ```
   https://api.siliconflow.cn
   ```

> 注意: 开发阶段可以在微信开发者工具中关闭域名校验
> 设置方法: 微信开发者工具右上角 -> 详情 -> 本地设置 -> 勾选"不校验合法域名..."

## 开始使用

### 生成图像

1. 切换到"生成"标签页
2. 在文本框中输入描述,例如:
   ```
   50% OFF 周末大促销,彩色气球,购物袋,扁平化矢量风格
   ```
   或
   ```
   科技感未来城市夜景,霓虹灯,赛博朋克风格
   ```

3. 点击"生成图像"按钮
4. 等待提示词生成和图像生成(可能需要1-2分钟)
5. 生成的图像会显示在页面上
6. 点击图像可以预览大图
7. 点击"下载图片"保存到手机相册

## 常见问题

### Q: 提示"构建npm失败"?

A: 确保已安装Node.js,并在项目根目录执行了 `npm install`

### Q: TabBar图标不显示?

A: 检查是否已在 `images` 目录下放置了4个图标文件,文件名必须与 `app.json` 中配置一致

### Q: API请求失败?

A:
1. 检查API密钥是否正确
2. 检查网络连接
3. 检查服务器域名是否已配置
4. 开发阶段可以关闭域名校验测试

### Q: 下载图片失败?

A:
1. 首次下载需要用户授权,请点击"允许"
2. 检查是否授予了保存相册权限
3. 进入微信设置手动授权

## 推荐的模型配置

### LLM模型 (提示词生成)

- **Qwen/Qwen3-8B** (默认) - 平衡性能和质量
- **deepseek-ai/DeepSeek-V3** - 更强的理解能力
- **THUDM/glm-4-9b-chat** - 中文优化

### 图像生成模型

- **Kwai-Kolors/Kolors** (默认) - 通用场景
- **black-forest-labs/FLUX.1-dev** - 高质量艺术风格
- **stabilityai/stable-diffusion-3** - 风格多样

## 获取API密钥

1. 访问: https://cloud.siliconflow.cn/
2. 注册账号
3. 进入控制台
4. 点击左侧菜单"API密钥"
5. 创建新的API密钥
6. 复制密钥并粘贴到小程序设置中

## 开发调试

### 调试模式

在微信开发者工具中:
- 点击菜单栏 **调试** -> **打开调试器**
- 查看 Console 日志
- 查看 Network 请求
- 查看 Storage 本地存储

### 查看日志

在 `utils/llm.js` 和 `utils/image.js` 中有详细的错误日志输出,可以在调试器中查看。

## 更新维护

### 更新vant-weapp

```bash
npm install @vant/weapp@latest --save
```

然后在微信开发者工具中重新构建npm。

## 技术支持

如有问题,请查看:
- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [vant-weapp 文档](https://vant-ui.github.io/vant-weapp)
- [SiliconFlow API 文档](https://docs.siliconflow.cn/)

---

祝您使用愉快! 🎉
