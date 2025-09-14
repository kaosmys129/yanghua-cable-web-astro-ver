# Yanghua Astro Frontend

这是Yanghua B2B网站的Astro前端重构版本。

## 开发

安装依赖：
```bash
npm install
```

启动开发服务器：
```bash
npm run dev
```

构建项目：
```bash
npm run build
```

预览构建结果：
```bash
npm run preview
```

## 项目结构

```
src/
├── components/         # React组件
├── layouts/           # Astro布局
├── pages/             # 页面路由
├── lib/               # 工具库
├── styles/            # 样式文件
└── i18n/              # 国际化配置
```

## 环境变量

复制 `.env.example` 到 `.env` 并配置：
- `PUBLIC_STRAPI_URL`: Strapi后端地址

## 技术栈

- Astro 4.x
- React 18
- TailwindCSS 4
- TypeScript
- Strapi集成