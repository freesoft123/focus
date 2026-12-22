# Focus

Focus 是一个基于 **Vue 3 + Spring Boot** 的 Schema 驱动可视化低代码平台。用户可以通过拖拽组件、配置属性、绑定数据源和发布页面来搭建数据可视化大屏，无需为每个页面单独编写前端代码。

## 项目结构

```text
.
├── focus/                  # Spring Boot 后端
│   ├── src/
│   ├── pom.xml
│   └── target/.gitkeep     # 构建目录占位
└── focus-2/                # Vue 3 前端
    ├── src/
    ├── public/
    ├── package.json
    ├── dist/.gitkeep       # 构建目录占位
    ├── logs/.gitkeep       # 运行目录占位
    ├── cache/.gitkeep      # 缓存目录占位
    └── node_modules/.gitkeep
```

## 核心能力

- JSON Schema 驱动的页面设计与运行时渲染
- 拖拽、缩放、标尺、图层、撤销/重做
- 动态组件注册与自动匹配的属性配置面板
- ECharts、地图、表格、媒体、文本及装饰组件
- 静态数据、HTTP API、SQL、WebSocket、MQTT 五类数据源
- 动态数据源路由与 HikariCP 连接池
- 基于 Monaco Editor 的 SQL、JSON 和表达式编辑
- 用户、分类、大屏、组件与数据源管理

## 启动后端

环境要求：JDK 8+、Maven、MySQL、Redis。

```bash
cd focus
export FOCUS_DB_URL='jdbc:mysql://localhost:3306/focus?useUnicode=true&characterEncoding=utf-8&useSSL=false&serverTimezone=UTC'
export FOCUS_DB_USERNAME='root'
export FOCUS_DB_PASSWORD='your-password'
export REDIS_PASSWORD=''
export JWT_SECRET='replace-with-a-long-random-secret'
export FOCUS_UPLOAD_DIR='/tmp/focus-upload'
mvn spring-boot:run
```

后端默认端口为 `8080`。

## 启动前端

环境要求：Node.js 16+。

```bash
cd focus-2
npm install
export VUE_APP_BAIDU_MAP_AK='your-baidu-map-ak'
npm run serve
```

生产构建：

```bash
npm run build
```

## 可选环境变量

| 变量 | 用途 |
|---|---|
| `FOCUS_DB_URL` | 默认 JDBC 地址 |
| `FOCUS_DB_USERNAME` | 默认数据库用户名 |
| `FOCUS_DB_PASSWORD` | 默认数据库密码 |
| `REDIS_PASSWORD` | Redis 密码 |
| `JWT_SECRET` | JWT 签名密钥 |
| `FOCUS_UPLOAD_DIR` | 上传文件保存目录 |
| `ALIYUN_ACCESS_KEY_ID` | 阿里云短信 AccessKey ID |
| `ALIYUN_ACCESS_KEY_SECRET` | 阿里云短信 AccessKey Secret |
| `VUE_APP_BAIDU_MAP_AK` | 百度地图 Web AK |

## 开源协议

本项目基于 [MIT License](LICENSE) 开源。
