# 老吃家 APP 产品需求文档（PRD）

## 📋 文档信息

| 项目名称 | 老吃家 - 智能饮食推荐与健康管理平台 |
|---------|----------------------------------|
| 文档版本 | v1.0 |
| 创建日期 | 2026-01-12 |
| 产品定位 | 基于 AI 的个性化饮食推荐与健康管理小程序 |
| 目标平台 | 微信小程序 + NestJS 后端 |

---

## 📌 一、项目概述

### 1.1 项目背景

在快节奏的现代生活中，"今天吃什么"成为困扰人们的日常难题。老吃家旨在通过智能推荐算法，结合用户的地域、季节、气候、个人偏好、心情等多维度因素，为用户提供个性化的饮食建议，同时帮助用户记录饮食、管理健康。

### 1.2 产品愿景

打造一个**懂你的智能饮食助手**，让每一餐都成为享受，让健康管理变得简单有趣。

### 1.3 核心价值

- **解决选择困难**：智能推荐，告别"吃什么"困扰
- **健康管理**：科学记录，营养分析，助力健康生活
- **个性化体验**：千人千面，越用越懂你
- **社交分享**：记录美食，分享生活

---

## 👥 二、目标用户与使用场景

### 2.1 目标用户画像

| 用户群体 | 特征描述 | 核心需求 |
|---------|---------|---------|
| **都市白领** | 25-40岁，工作繁忙，注重效率 | 快速决策、外卖推荐、健康管理 |
| **健身人群** | 健身爱好者，注重营养搭配 | 卡路里计算、营养分析、饮食计划 |
| **美食探索者** | 热爱尝试新餐厅，喜欢分享 | 餐厅推荐、打卡记录、社交分享 |
| **家庭主妇/煮夫** | 负责家庭饮食，追求健康营养 | 菜谱推荐、食材搭配、家人健康 |
| **学生群体** | 预算有限，追求性价比 | 平价推荐、周边美食、拼团优惠 |

### 2.2 典型使用场景

1. **午餐时刻**：用户不知道吃什么，打开 APP 获取推荐
2. **聚餐决策**：多人聚餐，根据大家口味推荐餐厅
3. **健身计划**：健身后需要补充营养，推荐高蛋白低脂餐
4. **天气影响**：雨天推荐热汤，炎热推荐清爽食物
5. **心情调节**：心情低落时推荐治愈系美食
6. **饮食记录**：拍照记录每天吃了什么，自动生成健康报告

---

## 🎯 三、核心功能模块

### 3.1 智能推荐系统 ⭐⭐⭐⭐⭐

#### 3.1.1 多维度推荐引擎

**功能描述**：基于多个维度为用户智能推荐美食

**推荐维度**：

1. **地理位置**
   - 获取用户当前位置
   - 推荐周边 1-5km 范围内的餐厅
   - 支持配送范围筛选（外卖场景）
   - 考虑交通便利性（地铁、公交站附近）

2. **时间因素**
   - 早餐时段（6:00-9:00）：推荐早点、粥、豆浆等
   - 午餐时段（11:00-14:00）：推荐正餐、快餐
   - 下午茶（14:00-17:00）：推荐甜品、轻食
   - 晚餐时段（17:00-21:00）：推荐正餐、火锅
   - 夜宵时段（21:00-01:00）：推荐烧烤、小吃

3. **季节气候**
   - **春季**：清淡、时令蔬菜（春笋、菠菜）
   - **夏季**：清凉、解暑（凉面、冰粉、冷饮）
   - **秋季**：滋补、温润（炖汤、贴秋膘）
   - **冬季**：暖身、高热量（火锅、羊肉、姜汤）
   - 实时天气：
     - 雨天 → 热汤、火锅
     - 晴热 → 冷饮、凉菜
     - 雾霾 → 清肺食物（木耳、银耳）

4. **个人偏好**
   - 口味偏好：酸甜苦辣咸、清淡/重口
   - 菜系偏好：川菜、粤菜、湘菜、日料、韩料等
   - 食材禁忌：过敏源、忌口（如海鲜过敏、不吃香菜）
   - 饮食习惯：素食、清真、低卡、生酮等
   - 价格偏好：人均消费区间

5. **心情状态**
   - 开心 😊 → 大餐、聚会类
   - 疲惫 😴 → 简单快捷、外卖
   - 焦虑 😰 → 治愈系（甜品、舒适食物）
   - 沮丧 😢 → 高热量、多巴胺食物（炸鸡、冰淇淋）
   - 兴奋 🤩 → 新奇特色、网红餐厅

6. **营养需求**
   - 健身增肌：高蛋白（鸡胸肉、牛肉）
   - 减脂瘦身：低卡、高纤维
   - 孕期营养：叶酸、DHA
   - 儿童成长：钙、维生素
   - 慢性病管理：低糖、低盐、低脂

7. **社交场景**
   - 独自就餐：小份、快速
   - 情侣约会：环境优雅、氛围浪漫
   - 家庭聚餐：适合老人小孩、大份量
   - 朋友聚会：热闹、可分享
   - 商务宴请：档次、私密性

#### 3.1.2 推荐算法

```
推荐分数 = 位置权重 * 0.25 
         + 时令权重 * 0.15 
         + 个人偏好权重 * 0.30 
         + 心情匹配度 * 0.10 
         + 营养匹配度 * 0.10 
         + 社交场景匹配 * 0.05
         + 热度/评分 * 0.05
```

#### 3.1.3 推荐展示

- **卡片式瀑布流**：每张卡片包含
  - 美食图片
  - 餐厅名称
  - 推荐理由（如："今天下雨，来碗热汤暖暖身子吧"）
  - 距离、价格、评分
  - 标签（如：适合聚餐、人气爆棚、新店开业）
  
- **摇一摇随机推荐**：选择困难症福音，摇一摇给你惊喜

- **智能问答模式**：
  - "我想吃清淡的"
  - "推荐附近的火锅"
  - "适合约会的餐厅"

### 3.2 饮食记录与健康管理 ⭐⭐⭐⭐⭐

#### 3.2.1 拍照识别

**功能描述**：通过 AI 图像识别技术，自动识别食物并记录

**核心能力**：
- 拍照识别食物种类（支持 1000+ 常见菜品）
- 自动估算食物重量/份量
- 计算卡路里、蛋白质、脂肪、碳水化合物
- 识别准确率 > 85%

**技术方案**：
- 接入百度 AI / 腾讯云 / 阿里云视觉 AI
- 本地模型：使用 TensorFlow Lite 离线识别

**交互流程**：
1. 用户拍照 → 2. AI 识别 → 3. 展示结果并可手动调整 → 4. 保存记录

#### 3.2.2 营养分析

**功能描述**：提供详细的营养成分分析和健康建议

**分析维度**：
- **三大营养素**：蛋白质、脂肪、碳水化合物
- **微量元素**：维生素 A/B/C/D、钙、铁、锌等
- **热量统计**：每日摄入 vs 推荐摄入
- **营养均衡度**：用雷达图展示各营养素摄入情况

**健康建议**：
- 每日摄入热量是否达标
- 营养是否均衡（如：蛋白质偏低，建议增加鱼肉类）
- 饮水提醒（根据运动量和气温）
- 饮食习惯分析（如：油脂摄入过多）

#### 3.2.3 饮食日记

**功能描述**：记录每天的饮食，形成个人健康档案

**记录方式**：
- 拍照记录
- 手动添加
- 语音输入："今天吃了一碗面"
- 从推荐记录自动添加

**日记功能**：
- 添加心情、标签
- 记录用餐地点、同行人
- 评分（好吃程度、服务、环境）
- 添加笔记（如：这家店的招牌菜是...）

#### 3.2.4 健康报告

**周报/月报**：
- 本周/月饮食概览（吃了多少顿，花费多少）
- 营养分析趋势图
- 热量摄入曲线
- 最常吃的食物 Top10
- 健康评分（0-100 分）
- 饮食建议

**年度报告**：
- 今年吃了多少顿饭
- 最喜欢的餐厅/菜品
- 尝试了多少新餐厅
- 健康数据年度对比
- 分享朋友圈

### 3.3 餐厅美食库 ⭐⭐⭐⭐

#### 3.3.1 餐厅信息

**基础信息**：
- 餐厅名称、logo、环境图片
- 地址、电话、营业时间
- 人均消费、支付方式
- 菜系、特色标签
- 停车信息、是否有包间

**评分体系**：
- 综合评分（口味、环境、服务）
- 用户评论与图片
- 热门菜品推荐
- 排队情况（实时）

#### 3.3.2 菜品数据库

- 菜品名称、图片、价格
- 营养成分（卡路里、蛋白质等）
- 口味标签（微辣、甜、咸等）
- 过敏原提示
- 推荐指数

#### 3.3.3 数据来源

- 大众点评 API
- 美团 API
- 用户上传（UGC）
- 爬虫抓取（合规）

### 3.4 个人中心与设置 ⭐⭐⭐

#### 3.4.1 用户资料

- 基础信息：昵称、头像、性别、年龄
- 身体数据：身高、体重、BMI
- 健康目标：减脂/增肌/保持/增重
- 每日目标热量

#### 3.4.2 偏好设置

- 口味偏好管理
- 食材禁忌/过敏
- 不喜欢的菜系
- 价格区间
- 推送设置

#### 3.4.3 我的收藏

- 收藏的餐厅
- 想去的餐厅（愿望清单）
- 收藏的菜品

#### 3.4.4 我的足迹

- 去过的餐厅地图
- 打卡记录
- 探店成就

### 3.5 社交与分享 ⭐⭐⭐

#### 3.5.1 动态广场

- 用户发布美食动态
- 图片、视频、文字
- 点赞、评论、转发
- 话题标签（如：#今日份的幸福）

#### 3.5.2 好友系统

- 添加好友
- 查看好友吃了什么
- 美食心得交流
- 组局功能（邀请好友一起吃饭）

#### 3.5.3 排行榜

- 美食达人榜（打卡最多）
- 健康之星（饮食最健康）
- 探店先锋（尝试新店最多）

### 3.6 智能饮食计划 ⭐⭐⭐⭐

#### 3.6.1 定制计划

**功能描述**：根据用户目标，生成个性化饮食计划

**计划类型**：
- 减脂计划（卡路里控制）
- 增肌计划（高蛋白）
- 健康饮食（营养均衡）
- 三高人群（低糖低脂低盐）
- 孕期营养计划

**计划内容**：
- 每日三餐推荐
- 营养目标分配
- 食材采购清单
- 菜谱推荐

#### 3.6.2 计划执行与监督

- 打卡提醒
- 完成度统计
- 偏离提醒（如：今天超标了 200 卡）
- 调整建议

### 3.7 菜谱与烹饪 ⭐⭐⭐

#### 3.7.1 菜谱库

- 家常菜谱
- 快手菜（15 分钟搞定）
- 健身餐
- 营养搭配方案
- 视频教程

#### 3.7.2 智能推荐菜谱

- 根据家里现有食材推荐菜谱
- 根据季节推荐时令菜
- 根据技能水平推荐难度

#### 3.7.3 购物清单

- 一键生成食材清单
- 关联生鲜电商（盒马、叮咚买菜）
- 预估价格

---

## 🎨 四、特色功能与创新点

### 4.1 AI 语音助手 🎙️

**功能描述**：通过语音对话，获取推荐和记录饮食

**交互示例**：
- 用户："今天吃什么？"
- AI："今天天气不错，推荐你去试试附近新开的粤菜馆，他们家的白切鸡特别正宗"
- 用户："我想吃辣的"
- AI："好的，为你推荐川菜，附近有..."

### 4.2 多人决策模式 👥

**场景**：聚餐时大家意见不统一

**功能**：
1. 发起组局，邀请好友加入
2. 每人选择自己的偏好
3. 系统综合所有人偏好推荐
4. 投票决定最终去哪家

### 4.3 盲盒推荐 🎁

**功能描述**：勇敢尝试，给你惊喜

- 随机推荐从未尝试过的餐厅/菜品
- 探索奖励：打卡新店获得积分
- 惊喜福利：盲盒可能包含优惠券

### 4.4 美食挑战 🏆

**功能描述**：游戏化饮食体验

**挑战类型**：
- 七天不重样挑战
- 全市火锅打卡挑战
- 健康饮食 30 天挑战
- 新店探索挑战

**奖励机制**：
- 完成挑战获得徽章
- 积分奖励
- 优惠券

### 4.5 食物过期提醒 📅

**功能描述**：管理家里的食材

- 录入购买的食材
- 自动提醒保质期
- 推荐消耗方案（快过期的食材怎么做）

### 4.6 餐厅预约与排队 📞

- 一键拨号预约
- 线上取号排队
- 实时查看排队情况
- 到号提醒

### 4.7 优惠与团购 💰

- 聚合各平台优惠信息
- 独家优惠券
- 拼团/砍价
- 会员卡管理

### 4.8 营养师咨询 👨‍⚕️

- 在线营养师咨询（付费）
- AI 营养师（免费基础咨询）
- 定制化饮食方案

### 4.9 餐后反馈与改进 📝

- 用餐后推送反馈问卷
- 根据反馈优化推荐算法
- 不好吃？告诉我原因，下次不推荐了

### 4.10 健康数据对接 ⌚

- 对接微信运动、Apple Health
- 同步步数、运动消耗
- 动态调整每日热量目标
- 智能手环/体脂秤数据同步

---

## 🏗️ 五、技术架构设计

### 5.1 技术栈

#### 前端（微信小程序）
- **框架**：原生小程序 / uni-app / Taro
- **UI 组件库**：Vant Weapp / ColorUI
- **状态管理**：Pinia / Vuex
- **数据可视化**：ECharts / F2

#### 后端
- **框架**：NestJS（已有）
- **数据库**：MariaDB / MySQL（已有 Prisma）
- **缓存**：Redis
- **搜索引擎**：Elasticsearch（餐厅/菜品搜索）
- **消息队列**：RabbitMQ / Bull（异步任务）

#### AI 与算法
- **推荐算法**：协同过滤 + 内容推荐 + 深度学习
- **图像识别**：
  - 云端：百度 AI / 腾讯云 / 阿里云
  - 本地：TensorFlow.js / ONNX Runtime
- **NLP**：意图识别、情感分析
- **LLM**：OpenAI API / 通义千问（已集成）

#### 第三方服务
- **地图服务**：腾讯地图 / 高德地图
- **天气服务**：和风天气
- **支付**：微信支付
- **对象存储**：阿里云 OSS（已集成）
- **数据来源**：大众点评、美团开放平台

### 5.2 系统架构图

```
┌─────────────────────────────────────────────┐
│           微信小程序端（用户层）              │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐       │
│  │ 推荐 │ │ 记录 │ │ 社交 │ │ 我的 │       │
│  └──────┘ └──────┘ └──────┘ └──────┘       │
└─────────────┬───────────────────────────────┘
              │ HTTPS / WebSocket
┌─────────────▼───────────────────────────────┐
│           API Gateway（网关层）              │
│    鉴权、限流、日志、监控、熔断               │
└─────────────┬───────────────────────────────┘
              │
┌─────────────▼───────────────────────────────┐
│           NestJS 服务层（业务层）            │
│  ┌────────────┐  ┌────────────┐            │
│  │ 推荐服务   │  │ 用户服务   │            │
│  │ - 算法引擎 │  │ - 用户管理 │            │
│  │ - 规则匹配 │  │ - 偏好设置 │            │
│  └────────────┘  └────────────┘            │
│  ┌────────────┐  ┌────────────┐            │
│  │ 饮食服务   │  │ 餐厅服务   │            │
│  │ - 记录管理 │  │ - 餐厅信息 │            │
│  │ - 营养分析 │  │ - 菜品库   │            │
│  └────────────┘  └────────────┘            │
│  ┌────────────┐  ┌────────────┐            │
│  │ AI 服务    │  │ 社交服务   │            │
│  │ - 图像识别 │  │ - 动态     │            │
│  │ - NLP      │  │ - 好友     │            │
│  └────────────┘  └────────────┘            │
└─────────────┬───────────────────────────────┘
              │
┌─────────────▼───────────────────────────────┐
│             数据层                           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐    │
│  │ MariaDB  │ │  Redis   │ │   ES     │    │
│  │ 业务数据 │ │ 缓存/队列│ │ 搜索引擎 │    │
│  └──────────┘ └──────────┘ └──────────┘    │
└─────────────────────────────────────────────┘
```

### 5.3 推荐系统架构

```
用户请求
   │
   ▼
┌──────────────┐
│ 特征工程层   │
│ - 位置       │
│ - 时间       │
│ - 天气       │
│ - 用户画像   │
└──────┬───────┘
       │
       ▼
┌──────────────────────────┐
│     召回层（多路召回）    │
│ - 协同过滤召回            │
│ - 基于内容召回            │
│ - 热门推荐召回            │
│ - 地理位置召回            │
│ - 个性化规则召回          │
└──────┬───────────────────┘
       │ 候选集（1000+）
       ▼
┌──────────────┐
│   粗排层     │
│ - 快速打分   │
│ - 过滤不符合 │
└──────┬───────┘
       │ 候选集（100+）
       ▼
┌──────────────┐
│   精排层     │
│ - 深度模型   │
│ - 多因素融合 │
└──────┬───────┘
       │ 候选集（20-50）
       ▼
┌──────────────┐
│   重排层     │
│ - 多样性     │
│ - 新鲜度     │
│ - 商业因素   │
└──────┬───────┘
       │
       ▼
   推荐结果
```

---

## 📊 六、数据模型设计

### 6.1 核心数据表

#### 用户表 (users)
```prisma
model User {
  id            String   @id @default(uuid())
  openid        String   @unique
  nickname      String?
  avatar        String?
  gender        Int?     @default(0) // 0:未知 1:男 2:女
  age           Int?
  height        Float?   // 身高(cm)
  weight        Float?   // 体重(kg)
  targetWeight  Float?   // 目标体重
  dailyCalories Float?   // 每日目标热量
  healthGoal    String?  // 健康目标: lose/gain/maintain
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  // 关联
  preferences   UserPreference?
  dietRecords   DietRecord[]
  favorites     Favorite[]
  reviews       Review[]
  posts         Post[]
}
```

#### 用户偏好表 (user_preferences)
```prisma
model UserPreference {
  id              String   @id @default(uuid())
  userId          String   @unique
  user            User     @relation(fields: [userId], references: [id])
  
  // 口味偏好
  tastePrefs      Json     // {spicy: 3, sweet: 4, salty: 2, sour: 1, bitter: 0}
  
  // 菜系偏好
  cuisinePrefs    Json     // ["川菜", "粤菜", "日料"]
  
  // 食材禁忌
  allergens       Json     // ["海鲜", "花生"]
  dislikes        Json     // ["香菜", "芹菜"]
  
  // 饮食习惯
  dietType        String?  // vegetarian/vegan/halal/keto
  
  // 价格偏好
  priceMin        Int?
  priceMax        Int?
  
  // 距离偏好
  maxDistance     Int?     // 最远距离(km)
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}
```

#### 餐厅表 (restaurants)
```prisma
model Restaurant {
  id            String   @id @default(uuid())
  name          String
  logo          String?
  images        Json     // 环境图片数组
  
  // 位置信息
  province      String
  city          String
  district      String
  address       String
  latitude      Float
  longitude     Float
  
  // 基础信息
  phone         String?
  openTime      String?  // "10:00-22:00"
  cuisine       String   // 菜系
  tags          Json     // 标签: ["适合聚餐", "有包间"]
  
  // 价格与评分
  avgPrice      Int      // 人均消费
  rating        Float    @default(0)
  tasteScore    Float    @default(0)
  envScore      Float    @default(0)
  serviceScore  Float    @default(0)
  
  // 外部平台ID
  mtShopId      String?  // 美团ID
  dpShopId      String?  // 大众点评ID
  
  // 营业状态
  isOpen        Boolean  @default(true)
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  // 关联
  dishes        Dish[]
  reviews       Review[]
  favorites     Favorite[]
}
```

#### 菜品表 (dishes)
```prisma
model Dish {
  id              String   @id @default(uuid())
  restaurantId    String
  restaurant      Restaurant @relation(fields: [restaurantId], references: [id])
  
  name            String
  images          Json     // 图片数组
  description     String?
  price           Float
  
  // 营养信息
  calories        Float?   // 卡路里(kcal)
  protein         Float?   // 蛋白质(g)
  fat             Float?   // 脂肪(g)
  carbs           Float?   // 碳水化合物(g)
  fiber           Float?   // 膳食纤维(g)
  sodium          Float?   // 钠(mg)
  
  // 标签
  tags            Json     // ["招牌菜", "微辣", "素食"]
  allergens       Json?    // 过敏原
  
  // 口味
  spicyLevel      Int?     @default(0) // 0-5
  
  isRecommended   Boolean  @default(false)
  isAvailable     Boolean  @default(true)
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}
```

#### 饮食记录表 (diet_records)
```prisma
model DietRecord {
  id          String   @id @default(uuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  
  // 时间信息
  recordDate  DateTime @default(now()) // 记录日期
  mealType    String   // breakfast/lunch/dinner/snack
  
  // 食物信息
  dishId      String?  // 如果是已知菜品
  dishName    String?  // 自定义名称
  images      Json?    // 拍照
  
  // 地点
  restaurantId String?
  location     String?
  
  // 营养信息
  calories    Float?
  protein     Float?
  fat         Float?
  carbs       Float?
  
  // 主观评价
  rating      Int?     // 1-5
  mood        String?  // happy/sad/tired/excited
  notes       String?  // 笔记
  
  // AI 识别结果
  aiResult    Json?    // AI 识别的详细结果
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@index([userId, recordDate])
}
```

#### 收藏表 (favorites)
```prisma
model Favorite {
  id            String   @id @default(uuid())
  userId        String
  user          User     @relation(fields: [userId], references: [id])
  restaurantId  String
  restaurant    Restaurant @relation(fields: [restaurantId], references: [id])
  
  type          String   // favorite/wishlist
  
  createdAt     DateTime @default(now())
  
  @@unique([userId, restaurantId])
}
```

#### 评论表 (reviews)
```prisma
model Review {
  id            String   @id @default(uuid())
  userId        String
  user          User     @relation(fields: [userId], references: [id])
  restaurantId  String
  restaurant    Restaurant @relation(fields: [restaurantId], references: [id])
  
  rating        Int      // 1-5
  tasteScore    Int?
  envScore      Int?
  serviceScore  Int?
  
  content       String?
  images        Json?
  
  likes         Int      @default(0)
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  @@index([restaurantId])
}
```

#### 社交动态表 (posts)
```prisma
model Post {
  id          String   @id @default(uuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  
  content     String
  images      Json?
  
  restaurantId String?
  dishName     String?
  tags         Json?
  
  likes       Int      @default(0)
  comments    Int      @default(0)
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@index([userId])
  @@index([createdAt])
}
```

#### 饮食计划表 (diet_plans)
```prisma
model DietPlan {
  id          String   @id @default(uuid())
  userId      String
  
  name        String   // 计划名称
  type        String   // lose/gain/maintain/custom
  
  startDate   DateTime
  endDate     DateTime
  
  // 目标
  targetCalories Float  // 每日目标热量
  targetProtein  Float?
  targetFat      Float?
  targetCarbs    Float?
  
  // 配置
  config      Json     // 具体配置
  
  status      String   @default("active") // active/paused/completed
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

---

## 🔌 七、API 接口设计

### 7.1 推荐模块

#### 获取智能推荐
```http
POST /api/v1/recommend
Content-Type: application/json

{
  "location": {
    "latitude": 31.2304,
    "longitude": 121.4737
  },
  "mood": "happy",
  "scene": "solo", // solo/date/family/friends/business
  "priceRange": [50, 100],
  "cuisine": ["川菜", "粤菜"]
}

Response:
{
  "code": 200,
  "message": "success",
  "data": {
    "recommendations": [
      {
        "id": "xxx",
        "name": "川香楼",
        "images": ["..."],
        "cuisine": "川菜",
        "avgPrice": 68,
        "rating": 4.5,
        "distance": 1.2,
        "reason": "今天心情不错，推荐你试试这家正宗川菜，麻辣鲜香让人欲罢不能！",
        "tags": ["人气爆棚", "适合聚餐"],
        "estimatedWaitTime": 15
      }
    ],
    "total": 50
  }
}
```

#### 摇一摇推荐
```http
GET /api/v1/recommend/shake?lat=31.2304&lng=121.4737
```

### 7.2 饮食记录模块

#### 拍照识别
```http
POST /api/v1/diet/recognize
Content-Type: multipart/form-data

image: [图片文件]

Response:
{
  "code": 200,
  "data": {
    "dishes": [
      {
        "name": "宫保鸡丁",
        "confidence": 0.95,
        "calories": 350,
        "protein": 28,
        "fat": 18,
        "carbs": 25
      }
    ]
  }
}
```

#### 添加饮食记录
```http
POST /api/v1/diet/records
Content-Type: application/json

{
  "recordDate": "2026-01-12T12:30:00Z",
  "mealType": "lunch",
  "dishName": "宫保鸡丁",
  "images": ["..."],
  "restaurantId": "xxx",
  "calories": 350,
  "rating": 5,
  "mood": "happy",
  "notes": "味道不错"
}
```

#### 获取营养统计
```http
GET /api/v1/diet/stats?startDate=2026-01-01&endDate=2026-01-12

Response:
{
  "code": 200,
  "data": {
    "totalCalories": 18500,
    "avgDailyCalories": 1542,
    "targetCalories": 1800,
    "nutrients": {
      "protein": { "total": 450, "avg": 37.5, "target": 60 },
      "fat": { "total": 380, "avg": 31.7, "target": 50 },
      "carbs": { "total": 1200, "avg": 100, "target": 180 }
    },
    "trend": [
      { "date": "2026-01-01", "calories": 1650 },
      { "date": "2026-01-02", "calories": 1520 }
    ]
  }
}
```

#### 生成健康报告
```http
GET /api/v1/diet/report?type=weekly&startDate=2026-01-06

Response:
{
  "code": 200,
  "data": {
    "period": "2026-01-06 至 2026-01-12",
    "totalMeals": 21,
    "totalCalories": 12800,
    "avgDailyCalories": 1829,
    "healthScore": 85,
    "nutrients": {...},
    "topDishes": ["宫保鸡丁", "番茄炒蛋"],
    "suggestions": [
      "本周蛋白质摄入偏低，建议增加鱼肉类",
      "碳水化合物摄入较多，可适当减少主食"
    ]
  }
}
```

### 7.3 餐厅模块

#### 餐厅详情
```http
GET /api/v1/restaurants/:id
```

#### 搜索餐厅
```http
GET /api/v1/restaurants/search?keyword=火锅&lat=31.2304&lng=121.4737&cuisine=川菜&priceMin=50&priceMax=100
```

#### 附近餐厅
```http
GET /api/v1/restaurants/nearby?lat=31.2304&lng=121.4737&radius=3
```

### 7.4 用户模块

#### 更新偏好
```http
PUT /api/v1/users/preferences
Content-Type: application/json

{
  "tastePrefs": {
    "spicy": 4,
    "sweet": 3
  },
  "cuisinePrefs": ["川菜", "湘菜"],
  "allergens": ["海鲜"],
  "dietType": "vegetarian"
}
```

### 7.5 社交模块

#### 发布动态
```http
POST /api/v1/posts
Content-Type: application/json

{
  "content": "今天的晚餐太棒了！",
  "images": ["..."],
  "restaurantId": "xxx",
  "tags": ["火锅", "聚餐"]
}
```

#### 动态列表
```http
GET /api/v1/posts?page=1&pageSize=20&type=following
```

---

## 🎯 八、非功能性需求

### 8.1 性能要求

- **响应时间**：
  - API 响应时间 < 200ms（P95）
  - 推荐结果返回 < 500ms
  - 图片识别 < 3s
  
- **并发量**：
  - 支持 1000+ QPS
  - 日活 10 万级

- **可用性**：
  - 系统可用性 >= 99.9%
  - 故障恢复时间 < 5min

### 8.2 安全性

- **数据安全**：
  - 用户敏感信息加密存储
  - HTTPS 传输
  - SQL 注入防护
  
- **隐私保护**：
  - 位置信息脱敏
  - 用户画像匿名化
  - 遵守《个人信息保护法》

- **接口安全**：
  - JWT 鉴权
  - 接口签名
  - 频率限制

### 8.3 可扩展性

- 微服务架构，模块解耦
- 支持水平扩展
- 数据库读写分离、分库分表

### 8.4 易用性

- 界面简洁直观
- 操作流程不超过 3 步
- 加载状态明确反馈
- 支持离线浏览（缓存）

### 8.5 兼容性

- 支持微信小程序基础库 2.10.0+
- 兼容 iOS 12+ / Android 5.0+

---

## 📈 九、运营与商业化

### 9.1 用户增长策略

1. **裂变活动**：
   - 邀请好友得优惠券
   - 分享动态得积分
   - 组局拼团

2. **内容营销**：
   - 美食攻略
   - 健康饮食科普
   - KOL 合作

3. **线下推广**：
   - 餐厅扫码送优惠
   - 地推活动

### 9.2 商业模式

1. **广告收入**：
   - 餐厅推广位
   - Banner 广告
   - 开屏广告

2. **佣金分成**：
   - 外卖订单抽佣
   - 团购分成
   - 预订服务费

3. **会员订阅**：
   - 高级功能（营养师咨询、无广告、更多推荐）
   - 月费 19.9 元 / 年费 199 元

4. **B 端服务**：
   - 餐厅 SaaS 系统
   - 数据分析服务
   - 精准营销

### 9.3 数据分析指标

- **用户指标**：DAU、MAU、留存率、活跃度
- **业务指标**：推荐点击率、记录完成率、分享率
- **商业指标**：订单量、GMV、客单价、转化率

---

## 🗓️ 十、项目路线图

### Phase 1：MVP（最小可行产品）- 2 个月

**目标**：验证核心功能

**功能范围**：
- ✅ 用户注册登录
- ✅ 基础推荐（位置、时间、偏好）
- ✅ 餐厅列表与详情
- ✅ 拍照识别与饮食记录
- ✅ 简单营养统计
- ✅ 收藏功能

**技术任务**：
- 搭建后端基础架构
- 接入第三方 API（地图、天气、AI）
- 数据库设计与实现
- 小程序基础页面

### Phase 2：完善体验 - 2 个月

**功能范围**：
- ✅ 高级推荐（心情、气候、社交场景）
- ✅ 营养分析与健康报告
- ✅ 饮食计划
- ✅ 菜谱推荐
- ✅ 社交动态
- ✅ 排行榜与成就系统

**优化**：
- 推荐算法优化
- UI/UX 优化
- 性能优化

### Phase 3：生态建设 - 3 个月

**功能范围**：
- ✅ 多人决策模式
- ✅ AI 语音助手
- ✅ 餐厅预约排队
- ✅ 优惠团购
- ✅ 营养师咨询
- ✅ 健康数据对接

**运营**：
- 内容运营
- 用户运营
- 商务合作

### Phase 4：商业化 - 持续

- 广告系统
- 会员体系
- B 端服务
- 数据产品

---

## 🎨 十一、UI/UX 设计要点

### 11.1 设计原则

1. **简洁直观**：减少操作步骤，一目了然
2. **温馨友好**：暖色调，亲切的文案
3. **个性化**：根据用户偏好定制界面
4. **即时反馈**：操作立即响应

### 11.2 色彩方案

- **主色**：#FF6B6B（活力橙红，代表美食热情）
- **辅色**：#4ECDC4（清新蓝绿，代表健康）
- **背景**：#F7F7F7（浅灰，舒适）
- **文字**：#333333（深灰）

### 11.3 关键页面

#### 首页
- 顶部：定位 + 搜索
- 轮播：推荐餐厅（大图）
- Tab：推荐 / 附近 / 收藏
- 卡片流：餐厅推荐

#### 推荐详情页
- 餐厅大图
- 推荐理由（醒目）
- 基础信息（距离、价格、评分）
- 热门菜品
- 用户评价
- 底部：导航 / 收藏 / 预约

#### 记录页
- 顶部：日期选择
- 时间轴：早/午/晚/加餐
- 每餐卡片：图片 + 营养信息
- 底部：拍照按钮（大）

#### 我的页面
- 头像 + 昵称
- 健康数据卡片（今日热量、本周统计）
- 功能入口：收藏、足迹、计划、设置

---

## 📝 十二、风险与挑战

### 12.1 技术风险

- **AI 识别准确率**：需要大量训练数据
- **推荐算法冷启动**：新用户缺少偏好数据
- **性能瓶颈**：并发量大时的系统压力

**应对**：
- 使用成熟的云服务
- 设计合理的默认推荐策略
- 缓存、CDN、负载均衡

### 12.2 数据风险

- **数据来源**：餐厅数据的完整性和准确性
- **数据更新**：餐厅信息变化（关店、换菜单）

**应对**：
- 多渠道数据聚合
- 用户 UGC 补充
- 定期数据清洗

### 12.3 运营风险

- **用户留存**：如何保持用户活跃
- **内容质量**：UGC 内容的质量控制

**应对**：
- 游戏化、激励机制
- 内容审核机制
- 运营引导优质内容

### 12.4 合规风险

- **隐私保护**：用户位置、饮食数据
- **食品安全**：推荐的餐厅出现食品安全问题

**应对**：
- 严格遵守法律法规
- 隐私政策透明
- 免责声明

---

## 📚 十三、附录

### 13.1 竞品分析

| 产品 | 定位 | 优势 | 劣势 | 差异化策略 |
|------|------|------|------|-----------|
| **大众点评** | 餐厅点评平台 | 数据全、用户多 | 推荐不够智能 | 智能推荐、健康管理 |
| **美团外卖** | 外卖平台 | 配送快、商家多 | 缺少健康功能 | 健康管理、个性化 |
| **薄荷健康** | 健康管理 | 营养分析专业 | 餐厅推荐弱 | 推荐 + 健康结合 |
| **下厨房** | 菜谱分享 | 菜谱丰富 | 没有推荐功能 | 外出就餐 + 在家做饭 |

**我们的差异化**：
1. **多维度智能推荐** - 不只是搜索，而是主动推荐
2. **健康管理闭环** - 推荐 → 记录 → 分析 → 改进
3. **情感化交互** - 考虑心情、场景等软性因素
4. **游戏化体验** - 让健康饮食变得有趣

### 13.2 参考资料

- 《精益创业》
- 《推荐系统实践》
- 《营养学基础》
- 微信小程序开发文档

### 13.3 术语表

- **BMI**：Body Mass Index，身体质量指数
- **BMR**：Basal Metabolic Rate，基础代谢率
- **TDEE**：Total Daily Energy Expenditure，每日总消耗
- **UGC**：User Generated Content，用户生成内容
- **QPS**：Queries Per Second，每秒查询数

---

## ✅ 十四、总结

"老吃家"不仅是一个解决"吃什么"的工具，更是一个智能的饮食健康管家。通过 AI 技术和大数据分析，为用户提供个性化的饮食建议，帮助用户养成健康的饮食习惯，享受美食的同时保持健康。

**核心竞争力**：
1. 多维度智能推荐算法
2. 完整的健康管理闭环
3. 情感化与游戏化体验
4. 社交分享与激励机制

**下一步行动**：
1. 组建开发团队
2. 确定技术方案
3. UI/UX 设计
4. 开发 MVP
5. 小范围测试
6. 迭代优化
7. 正式发布

---

**文档结束**

如有疑问或需要进一步细化某个模块，请随时沟通！
