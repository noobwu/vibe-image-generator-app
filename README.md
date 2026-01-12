# 社交媒体图像生成器 - 微信小程序

基于 [vant-weapp v1.11.7](https://vant-ui.github.io/vant-weapp) 组件库的社交媒体图像生成器微信小程序。

## 功能特性

- ✨ **智能文本转图像**: 输入任意文本,一键生成精美图像
- 🎯 **提示词优化**: 使用LLM自动优化图像生成提示词
- 🖼️ **高清图像生成**: 支持多种图像生成模型
- 💾 **一键下载**: 直接保存生成的图片到手机相册
- ⚙️ **灵活配置**: 可自定义API地址、密钥和模型
- 🔒 **安全可靠**: 密钥本地存储,保护隐私

## 技术栈

- 微信小程序原生开发
- [vant-weapp v1.11.7](https://vant-ui.github.io/vant-weapp) - 微信小程序UI组件库
- SiliconFlow API - LLM和图像生成服务

## 项目结构

```
├── pages/
│   ├── index/           # 主页面(图像生成)
│   │   ├── index.wxml   # 页面结构
│   │   ├── index.wxss   # 页面样式
│   │   ├── index.js     # 页面逻辑
│   │   └── index.json   # 页面配置
│   └── settings/        # 设置页面
│       ├── settings.wxml
│       ├── settings.wxss
│       ├── settings.js
│       └── settings.json
├── utils/
│   ├── request.js       # 网络请求封装
│   ├── llm.js          # LLM API调用
│   └── image.js        # 图像生成API调用
├── app.js              # 小程序入口
├── app.json            # 小程序配置
├── app.wxss            # 全局样式
└── package.json        # 项目依赖
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 构建npm包

在微信开发者工具中:
1. 点击菜单栏 **工具** -> **构建 npm**
2. 等待构建完成

### 3. 配置小程序

1. 修改 `project.config.json` 中的 `appid` 为你的小程序AppID
2. 在微信开发者工具中打开项目

### 4. 配置API密钥

在小程序中:
1. 进入"设置"标签页
2. 配置LLM API:
   - API地址: `https://api.siliconflow.cn/v1/chat/completions`
   - API密钥: 你的SiliconFlow API密钥
   - 模型: `Qwen/Qwen3-8B` (可自定义)
   - 系统提示词: 可自定义优化逻辑
3. 配置图像生成API:
   - API地址: `https://api.siliconflow.cn/v1/images/generations`
   - API密钥: 你的SiliconFlow API密钥
   - 模型: `Kwai-Kolors/Kolors` (可自定义)
4. 点击"测试连接"验证配置
5. 点击"保存配置"

### 5. 开始使用

1. 进入"生成"标签页
2. 在文本框中输入你想要生成图像的描述
3. 点击"生成图像"按钮
4. 等待图像生成完成
5. 预览或下载图像到相册

## API配置说明

### LLM API

用于将用户输入转换为优化的图像生成提示词。

**默认配置**:
- API地址: `https://api.siliconflow.cn/v1/chat/completions`
- 模型: `Qwen/Qwen3-8B`
- 超时时间: 60秒
- 重试次数: 3次

**系统提示词示例**:
```
你是专业的封面设计师,把用户的输入,转化为一张专业的封面图的文本描述提示词,直接输出提示词给我:
the image ……
```

### 图像生成API

基于提示词生成高清图像。

**默认配置**:
- API地址: `https://api.siliconflow.cn/v1/images/generations`
- 模型: `Kwai-Kolors/Kolors`
- 超时时间: 120秒
- 重试次数: 3次

## 功能说明

### 图像生成流程

1. **输入文本**: 用户输入任意文本描述
2. **生成提示词**: 系统调用LLM API将文本转换为优化提示词
3. **生成图像**: 基于提示词调用图像生成API
4. **展示结果**: 在页面展示生成的图像
5. **下载保存**: 用户可选择下载图像到相册

### 错误处理

- 自动重试机制(LLM: 3次, 图像: 3次)
- 超时处理(LLM: 60s, 图像: 120s)
- 友好的错误提示
- 加载状态显示

### 权限说明

小程序需要以下权限:
- `scope.writePhotosAlbum`: 保存图片到相册(需用户授权)

## 注意事项

1. **API密钥安全**: API密钥保存在本地存储,请勿泄露
2. **网络请求**: 确保服务器域名已在微信公众平台配置
3. **图片预览**: 生成的图片URL可能有有效期,建议及时下载
4. **模型选择**: 不同模型可能生成不同风格的图像,请根据需求选择

## 常见问题

### Q: 提示"需要您授权保存相册"?
A: 首次下载图片时需要用户授权保存相册权限,点击允许即可。

### Q: 图像生成失败?
A: 请检查:
1. API密钥是否正确
2. API地址是否可访问
3. 网络连接是否正常
4. 模型名称是否正确

### Q: 提示词生成失败?
A: 请检查LLM API配置是否正确,并确保有足够的API配额。

## 许可证

MIT License

## 联系方式

如有问题或建议,欢迎提出Issue。

---

*本项目基于 vant-weapp v1.11.7 开发*
