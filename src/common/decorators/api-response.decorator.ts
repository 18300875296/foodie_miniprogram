import { applyDecorators, Type } from '@nestjs/common';

// 尝试导入 Swagger，如果未安装则使用空实现

let ApiResponse: any; // NOSONAR

let ApiExtraModels: any; // NOSONAR

let getSchemaPath: any; // NOSONAR
let hasSwagger = false;

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const swagger = require('@nestjs/swagger'); // NOSONAR
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
  ApiResponse = swagger.ApiResponse;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
  ApiExtraModels = swagger.ApiExtraModels;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
  getSchemaPath = swagger.getSchemaPath;
  hasSwagger = true;
} catch {
  // Swagger 未安装，使用空实现
  ApiResponse = () => () => {};
  ApiExtraModels = () => () => {};
  getSchemaPath = () => '';
}

/**
 * 分页响应元数据接口
 */
export interface PaginatedResponseMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/**
 * 分页响应接口
 */
export interface PaginatedResponse<T> {
  items: T[];
  meta: PaginatedResponseMeta;
}

/**
 * 统一 API 响应接口（带分页）
 */
export interface ApiPaginatedResponseData<T> {
  success: true;
  code: number;
  message?: string;
  data: PaginatedResponse<T>;
  timestamp: string;
  path: string;
}

/**
 * 统一 API 错误响应接口
 */
export interface ApiErrorResponseData {
  success: false;
  code: number;
  message: string;
  timestamp: string;
  path: string;
  statusCode: number;
  details?: unknown;
}

/**
 * 分页响应装饰器
 * 用于 Swagger 文档中标记分页响应接口
 *
 * 注意：此装饰器需要安装 @nestjs/swagger 包
 * 如果未安装，此装饰器将不会生效
 *
 * @param model 数据模型类
 * @param description 响应描述
 *
 * @example
 * ```typescript
 * @Controller('users')
 * export class UserController {
 *   @ApiPaginatedResponse(UserDto, '用户列表')
 *   @Get()
 *   findAll(@Query() query: PageDto) {
 *     // 返回分页数据
 *   }
 * }
 * ```
 */
export const ApiPaginatedResponse = <TModel extends Type<unknown>>(
  model: TModel,
  description = '分页响应',
) => {
  if (!hasSwagger) {
    // 如果 Swagger 未安装，返回空装饰器
    return applyDecorators();
  }

  return applyDecorators(
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-argument
    ApiExtraModels(model),
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-argument
    ApiResponse({
      status: 200,
      description,
      schema: {
        allOf: [
          {
            properties: {
              success: {
                type: 'boolean',
                example: true,
              },
              code: {
                type: 'number',
                example: 200,
              },
              message: {
                type: 'string',
                example: '操作成功',
              },
              data: {
                type: 'object',
                properties: {
                  items: {
                    type: 'array',
                    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
                    items: { $ref: getSchemaPath(model) },
                  },
                  meta: {
                    type: 'object',
                    properties: {
                      page: {
                        type: 'number',
                        example: 1,
                      },
                      pageSize: {
                        type: 'number',
                        example: 10,
                      },
                      total: {
                        type: 'number',
                        example: 100,
                      },
                      totalPages: {
                        type: 'number',
                        example: 10,
                      },
                    },
                  },
                },
              },
              timestamp: {
                type: 'string',
                example: '2024-01-01T00:00:00.000Z',
              },
              path: {
                type: 'string',
                example: '/users',
              },
            },
          },
        ],
      },
    }),
  );
};

/**
 * 错误响应装饰器
 * 用于 Swagger 文档中标记错误响应
 *
 * 注意：此装饰器需要安装 @nestjs/swagger 包
 * 如果未安装，此装饰器将不会生效
 *
 * @param statusCode HTTP 状态码
 * @param description 错误描述
 * @param example 错误示例
 *
 * @example
 * ```typescript
 * @Controller('users')
 * export class UserController {
 *   @ApiErrorResponse(404, '用户不存在')
 *   @Get(':id')
 *   findOne(@Param('id') id: string) {
 *     // 可能返回 404 错误
 *   }
 * }
 * ```
 */
export const ApiErrorResponse = (
  statusCode: number,
  description = '错误响应',
  example?: ApiErrorResponseData,
) => {
  if (!hasSwagger) {
    // 如果 Swagger 未安装，返回空装饰器
    return applyDecorators();
  }

  return applyDecorators(
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-argument
    ApiResponse({
      status: statusCode,
      description,
      schema: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: false,
          },
          code: {
            type: 'number',
            example: statusCode,
          },
          message: {
            type: 'string',
            example: example?.message || description,
          },
          timestamp: {
            type: 'string',
            example: example?.timestamp || new Date().toISOString(),
          },
          path: {
            type: 'string',
            example: example?.path || '/api/example',
          },
          statusCode: {
            type: 'number',
            example: statusCode,
          },
          details: {
            type: 'object',
            example: example?.details || {},
          },
        },
      },
    }),
  );
};

/**
 * 成功响应装饰器
 * 用于 Swagger 文档中标记成功响应
 *
 * 注意：此装饰器需要安装 @nestjs/swagger 包
 * 如果未安装，此装饰器将不会生效
 *
 * @param model 数据模型类（可选）
 * @param description 响应描述
 *
 * @example
 * ```typescript
 * @Controller('users')
 * export class UserController {
 *   @ApiSuccessResponse(UserDto, '用户信息')
 *   @Get(':id')
 *   findOne(@Param('id') id: string) {
 *     // 返回用户数据
 *   }
 * }
 * ```
 */
export const ApiSuccessResponse = <TModel extends Type<unknown>>(
  model?: TModel,
  description = '成功响应',
) => {
  if (!hasSwagger) {
    // 如果 Swagger 未安装，返回空装饰器
    return applyDecorators();
  }

  const decorators = [
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    ApiResponse({ status: 200, description }),
  ];

  if (model) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    decorators.push(ApiExtraModels(model));
    decorators.push(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call
      ApiResponse({
        status: 200,
        description,
        schema: {
          allOf: [
            {
              properties: {
                success: {
                  type: 'boolean',
                  example: true,
                },
                code: {
                  type: 'number',
                  example: 200,
                },
                message: {
                  type: 'string',
                  example: '操作成功',
                },
                data: {
                  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
                  $ref: getSchemaPath(model),
                },
                timestamp: {
                  type: 'string',
                  example: '2024-01-01T00:00:00.000Z',
                },
                path: {
                  type: 'string',
                  example: '/api/example',
                },
              },
            },
          ],
        },
      }),
    );
  }

  return applyDecorators(...decorators);
};
