# 老吃家 APP - 业务模块说明

本目录包含老吃家APP的所有核心业务模块,每个模块都遵循NestJS的标准架构模式。

## 📁 模块结构

```
modules/
├── users/              # 用户系统模块
├── recommendations/    # 推荐系统模块
├── restaurants/        # 餐厅数据模块
├── diet-records/       # 饮食记录模块
├── nutrition/          # 营养统计模块
├── favorites/          # 收藏功能模块
└── preferences/        # 用户偏好设置模块
```

## 🔧 模块详情

### 1. 用户系统模块 (users)

**功能**: 微信登录、用户资料管理

**核心接口**:
- `POST /users/wechat/login` - 微信小程序登录
- `GET /users/profile` - 获取用户资料
- `PUT /users/:id/profile` - 更新用户资料
- `GET /users/:id` - 获取用户详情

**DTO**:
- `WechatLoginDto` - 微信登录参数
- `UpdateUserProfileDto` - 更新用户资料
- `GetUserProfileDto` - 查询用户资料

---

### 2. 推荐系统模块 (recommendations)

**功能**: 位置、时间、偏好推荐

**核心接口**:
- `POST /recommendations` - 综合推荐
- `POST /recommendations/location` - 基于位置的推荐
- `POST /recommendations/time` - 基于时间的推荐
- `POST /recommendations/preference` - 基于偏好的推荐

**DTO**:
- `GetRecommendationsDto` - 综合推荐参数
- `LocationBasedRecommendDto` - 位置推荐参数
- `TimeBasedRecommendDto` - 时间推荐参数
- `PreferenceBasedRecommendDto` - 偏好推荐参数

**核心算法** (待实现):
- 协同过滤推荐
- 基于内容推荐
- 场景化推荐

---

### 3. 餐厅数据模块 (restaurants)

**功能**: 餐厅列表、详情、搜索

**核心接口**:
- `GET /restaurants` - 获取餐厅列表
- `GET /restaurants/search` - 搜索餐厅
- `GET /restaurants/:id` - 获取餐厅详情
- `POST /restaurants` - 创建餐厅
- `PUT /restaurants/:id` - 更新餐厅信息
- `DELETE /restaurants/:id` - 删除餐厅
- `GET /restaurants/:id/dishes` - 获取餐厅菜品
- `GET /restaurants/nearby` - 获取附近餐厅

**DTO**:
- `CreateRestaurantDto` - 创建餐厅
- `UpdateRestaurantDto` - 更新餐厅
- `SearchRestaurantsDto` - 搜索餐厅
- `GetRestaurantListDto` - 餐厅列表查询

---

### 4. 饮食记录模块 (diet-records)

**功能**: 拍照识别、手动记录

**核心接口**:
- `GET /diet-records` - 获取饮食记录列表
- `GET /diet-records/:id` - 获取饮食记录详情
- `POST /diet-records` - 手动创建饮食记录
- `POST /diet-records/recognize` - 拍照识别食物
- `PUT /diet-records/:id` - 更新饮食记录
- `DELETE /diet-records/:id` - 删除饮食记录
- `GET /diet-records/user/:userId/today` - 获取今日记录
- `GET /diet-records/user/:userId/statistics` - 获取用户统计

**DTO**:
- `CreateDietRecordDto` - 创建饮食记录
- `UpdateDietRecordDto` - 更新饮食记录
- `GetDietRecordsDto` - 查询饮食记录
- `RecognizeFoodDto` - 食物识别参数

**待集成服务**:
- 百度AI图像识别
- 腾讯云图像识别
- 营养数据库

---

### 5. 营养统计模块 (nutrition)

**功能**: 基础热量统计、营养分析

**核心接口**:
- `GET /nutrition/user/:userId/daily` - 每日营养统计
- `GET /nutrition/user/:userId/weekly` - 每周营养统计
- `GET /nutrition/user/:userId/monthly` - 每月营养统计
- `GET /nutrition/user/:userId/report` - 生成营养报告
- `GET /nutrition/user/:userId/trends` - 营养趋势分析
- `GET /nutrition/user/:userId/goals` - 营养目标达成
- `GET /nutrition/food/:foodName` - 查询食物营养

**DTO**:
- `GetNutritionStatsDto` - 营养统计查询
- `GetNutritionReportDto` - 营养报告参数

**核心功能** (待实现):
- BMR计算 (基础代谢率)
- 每日推荐摄入量计算
- 营养均衡性分析

---

### 6. 收藏功能模块 (favorites)

**功能**: 收藏餐厅、我的收藏

**核心接口**:
- `GET /favorites/user/:userId` - 获取用户收藏列表
- `POST /favorites` - 添加收藏
- `DELETE /favorites/:id` - 取消收藏
- `GET /favorites/check` - 检查是否已收藏
- `GET /favorites/user/:userId/count` - 获取收藏数量
- `GET /favorites/user/:userId/recent` - 获取最近收藏

**DTO**:
- `AddFavoriteDto` - 添加收藏
- `GetFavoritesDto` - 查询收藏列表

---

### 7. 用户偏好设置模块 (preferences)

**功能**: 口味、禁忌、价格偏好

**核心接口**:
- `GET /preferences/user/:userId` - 获取用户偏好设置
- `POST /preferences/user/:userId` - 创建用户偏好
- `PUT /preferences/user/:userId` - 更新用户偏好
- `PUT /preferences/user/:userId/cuisines` - 更新菜系偏好
- `PUT /preferences/user/:userId/taste` - 更新口味偏好
- `PUT /preferences/user/:userId/price` - 更新价格偏好
- `PUT /preferences/user/:userId/dietary-restrictions` - 更新饮食禁忌
- `GET /preferences/cuisines` - 获取所有可选菜系
- `GET /preferences/allergens` - 获取所有过敏原选项

**DTO**:
- `CreatePreferenceDto` - 创建偏好设置
- `UpdatePreferenceDto` - 更新偏好设置
- `UpdateCuisinePreferenceDto` - 更新菜系偏好
- `UpdateTastePreferenceDto` - 更新口味偏好
- `UpdatePricePreferenceDto` - 更新价格偏好
- `UpdateDietaryRestrictionsDto` - 更新饮食禁忌

**偏好选项**:
- 菜系: 川菜、粤菜、湘菜、鲁菜等
- 口味: 辣度、甜度、咸度、酸度 (0-5级)
- 价格: 最低价格、最高价格
- 禁忌: 过敏原、素食、清真、低糖、低脂等

---

## 🚀 使用方法

### 在 app.module.ts 中引入模块

```typescript
import { Module } from '@nestjs/common';
import { 
  UsersModule,
  RecommendationsModule,
  RestaurantsModule,
  DietRecordsModule,
  NutritionModule,
  FavoritesModule,
  PreferencesModule,
} from './modules';

@Module({
  imports: [
    // 其他模块...
    UsersModule,
    RecommendationsModule,
    RestaurantsModule,
    DietRecordsModule,
    NutritionModule,
    FavoritesModule,
    PreferencesModule,
  ],
})
export class AppModule {}
```

---

## 📝 开发说明

### 模块架构

每个模块遵循标准的NestJS架构:

```
module-name/
├── module-name.module.ts      # 模块定义
├── module-name.controller.ts  # 控制器(路由)
├── module-name.service.ts     # 服务层(业务逻辑)
└── dto/                       # 数据传输对象
    ├── index.ts
    ├── create-xxx.dto.ts
    ├── update-xxx.dto.ts
    └── ...
```

### Service层实现说明

所有Service方法都已定义但未实现,标记为 `TODO`,需要后续实现:

```typescript
async methodName(params) {
  // TODO: 实现具体业务逻辑
  // 1. 步骤1
  // 2. 步骤2
  // 3. 步骤3
  throw new Error('Method not implemented.');
}
```

### DTO验证

所有DTO都已配置了完整的验证规则:
- `@IsNotEmpty()` - 必填
- `@IsOptional()` - 可选
- `@IsString()` - 字符串
- `@IsNumber()` - 数字
- `@IsEnum()` - 枚举
- `@Min()` / `@Max()` - 数值范围
- 等等...

### Swagger文档

所有接口都已配置Swagger文档:
- `@ApiTags()` - API分组
- `@ApiOperation()` - 接口说明
- `@ApiProperty()` - 字段说明
- `@ApiResponse()` - 响应类型

---

## 📊 数据库设计

需要配合 `prisma/schema.prisma` 定义以下数据模型:

1. **User** - 用户表
2. **Restaurant** - 餐厅表
3. **Dish** - 菜品表
4. **DietRecord** - 饮食记录表
5. **Favorite** - 收藏表
6. **UserPreference** - 用户偏好表
7. **NutritionData** - 营养数据表

---

## 🔗 模块依赖关系

```
UsersModule
    ↓
PreferencesModule → RecommendationsModule → RestaurantsModule
    ↓                                            ↓
DietRecordsModule ← FavoritesModule ←────────────┘
    ↓
NutritionModule
```

---

## ✅ 下一步工作

1. **数据库设计**: 在 `prisma/schema.prisma` 中定义数据模型
2. **Service实现**: 逐个实现Service层的业务逻辑
3. **第三方集成**: 集成百度AI、腾讯地图、和风天气等服务
4. **单元测试**: 为每个Service编写单元测试
5. **集成测试**: 编写E2E测试
6. **性能优化**: 添加缓存、索引优化等

---

## 📚 相关文档

- [项目需求分析](../../docs/项目需求分析-老吃家APP.md)
- [需求文档](../../docs/需求文档-老吃家APP.md)
- [数据库设置指南](../../docs/数据库设置指南.md)

---

**版本**: v1.0  
**创建日期**: 2026-01-12  
**状态**: ✅ 模块结构已完成,待实现业务逻辑

