import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

/**
 * Multer 文件类型定义
 */
interface MulterFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  destination: string;
  filename: string;
  path: string;
  buffer?: Buffer;
}

/**
 * 文件验证选项
 */
export interface FileValidationOptions {
  /** 允许的文件类型（MIME 类型数组） */
  allowedMimeTypes?: string[];
  /** 允许的文件扩展名（如 ['jpg', 'png', 'pdf']） */
  allowedExtensions?: string[];
  /** 最大文件大小（字节） */
  maxSize?: number;
  /** 是否必需 */
  required?: boolean;
}

/**
 * 文件验证管道
 *
 * 用于验证上传的文件是否符合要求
 *
 * 使用示例：
 * @Post('upload')
 * @UseInterceptors(FileInterceptor('file'))
 * uploadFile(@UploadedFile(FileValidationPipe) file: any) {
 *   return { filename: file.filename };
 * }
 *
 * 或者使用自定义选项：
 * @Post('upload')
 * @UseInterceptors(FileInterceptor('file'))
 * uploadFile(@UploadedFile(new FileValidationPipe({
 *   allowedMimeTypes: ['image/jpeg', 'image/png'],
 *   maxSize: 5 * 1024 * 1024, // 5MB
 * })) file: Express.Multer.File) {
 *   return { filename: file.filename };
 * }
 */
@Injectable()
export class FileValidationPipe implements PipeTransform {
  private readonly options: Required<FileValidationOptions>;

  constructor(options?: FileValidationOptions) {
    this.options = {
      allowedMimeTypes: options?.allowedMimeTypes ?? [],
      allowedExtensions: options?.allowedExtensions ?? [],
      maxSize: options?.maxSize ?? Infinity,
      required: options?.required ?? true,
    };
  }

  transform(
    value: MulterFile | MulterFile[] | undefined,
    metadata: ArgumentMetadata,
  ): MulterFile | MulterFile[] | undefined {
    // 如果文件不是必需的且值为空，直接返回
    if (!this.options.required && !value) {
      return value;
    }

    // 如果是数组，验证每个文件
    if (Array.isArray(value)) {
      return value.map((file) => this.validateFile(file));
    }

    // 验证单个文件
    if (!value) {
      throw new BadRequestException({
        success: false,
        code: 400,
        message: '文件是必需的',
        timestamp: new Date().toISOString(),
        path: metadata.data || '文件',
        statusCode: 400,
      });
    }

    return this.validateFile(value);
  }

  /**
   * 验证单个文件
   */
  private validateFile(file: MulterFile): MulterFile {
    // 验证文件大小
    if (file.size > this.options.maxSize) {
      const maxSizeMB = (this.options.maxSize / (1024 * 1024)).toFixed(2);
      throw new BadRequestException({
        success: false,
        code: 400,
        message: `文件大小超过限制（最大 ${maxSizeMB}MB）`,
        timestamp: new Date().toISOString(),
        path: '文件',
        statusCode: 400,
        details: {
          field: 'file',
          value: {
            filename: file.filename,
            size: file.size,
            mimetype: file.mimetype,
          },
          maxSize: this.options.maxSize,
          actualSize: file.size,
        },
      });
    }

    // 验证 MIME 类型
    if (
      this.options.allowedMimeTypes.length > 0 &&
      !this.options.allowedMimeTypes.includes(file.mimetype)
    ) {
      throw new BadRequestException({
        success: false,
        code: 400,
        message: `不支持的文件类型: ${file.mimetype}`,
        timestamp: new Date().toISOString(),
        path: '文件',
        statusCode: 400,
        details: {
          field: 'file',
          value: {
            filename: file.filename,
            mimetype: file.mimetype,
          },
          allowedMimeTypes: this.options.allowedMimeTypes,
        },
      });
    }

    // 验证文件扩展名
    if (this.options.allowedExtensions.length > 0) {
      const fileExtension = this.getFileExtension(file.originalname);
      if (
        !this.options.allowedExtensions.includes(fileExtension.toLowerCase())
      ) {
        throw new BadRequestException({
          success: false,
          code: 400,
          message: `不支持的文件扩展名: ${fileExtension}`,
          timestamp: new Date().toISOString(),
          path: '文件',
          statusCode: 400,
          details: {
            field: 'file',
            value: {
              filename: file.filename,
              originalname: file.originalname,
            },
            allowedExtensions: this.options.allowedExtensions,
          },
        });
      }
    }

    return file;
  }

  /**
   * 获取文件扩展名
   */
  private getFileExtension(filename: string): string {
    const lastDotIndex = filename.lastIndexOf('.');
    if (lastDotIndex === -1) {
      return '';
    }
    return filename.substring(lastDotIndex + 1);
  }
}
