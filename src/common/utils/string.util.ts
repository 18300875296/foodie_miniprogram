/**
 * 字符串工具类
 * 提供字符串相关的辅助函数
 *
 * @example
 * ```typescript
 * // 首字母大写
 * const result = StringUtil.capitalize('hello');
 * // "Hello"
 * ```
 */
export class StringUtil {
  /**
   * 首字母大写
   * @param str 字符串
   * @returns 首字母大写的字符串
   */
  static capitalize(str: string): string {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  /**
   * 首字母小写
   * @param str 字符串
   * @returns 首字母小写的字符串
   */
  static uncapitalize(str: string): string {
    if (!str) return str;
    return str.charAt(0).toLowerCase() + str.slice(1);
  }

  /**
   * 驼峰命名转下划线命名
   * @param str 驼峰命名的字符串
   * @returns 下划线命名的字符串
   *
   * @example
   * ```typescript
   * StringUtil.camelToSnake('userName') // "user_name"
   * StringUtil.camelToSnake('getUserInfo') // "get_user_info"
   * ```
   */
  static camelToSnake(str: string): string {
    return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
  }

  /**
   * 下划线命名转驼峰命名
   * @param str 下划线命名的字符串
   * @returns 驼峰命名的字符串
   *
   * @example
   * ```typescript
   * StringUtil.snakeToCamel('user_name') // "userName"
   * StringUtil.snakeToCamel('get_user_info') // "getUserInfo"
   * ```
   */
  static snakeToCamel(str: string): string {
    return str.replace(/_([a-z])/g, (_, letter: string) =>
      letter.toUpperCase(),
    );
  }

  /**
   * 驼峰命名转短横线命名（kebab-case）
   * @param str 驼峰命名的字符串
   * @returns 短横线命名的字符串
   *
   * @example
   * ```typescript
   * StringUtil.camelToKebab('userName') // "user-name"
   * StringUtil.camelToKebab('getUserInfo') // "get-user-info"
   * ```
   */
  static camelToKebab(str: string): string {
    return str.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
  }

  /**
   * 短横线命名转驼峰命名
   * @param str 短横线命名的字符串
   * @returns 驼峰命名的字符串
   *
   * @example
   * ```typescript
   * StringUtil.kebabToCamel('user-name') // "userName"
   * StringUtil.kebabToCamel('get-user-info') // "getUserInfo"
   * ```
   */
  static kebabToCamel(str: string): string {
    return str.replace(/-([a-z])/g, (_, letter: string) =>
      letter.toUpperCase(),
    );
  }

  /**
   * 截断字符串
   * @param str 字符串
   * @param maxLength 最大长度
   * @param suffix 后缀，默认为 '...'
   * @returns 截断后的字符串
   */
  static truncate(
    str: string,
    maxLength: number,
    suffix: string = '...',
  ): string {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength - suffix.length) + suffix;
  }

  /**
   * 移除字符串两端的空白字符
   * @param str 字符串
   * @returns 处理后的字符串
   */
  static trim(str: string): string {
    return str.trim();
  }

  /**
   * 移除字符串中的所有空白字符
   * @param str 字符串
   * @returns 处理后的字符串
   */
  static removeWhitespace(str: string): string {
    return str.replace(/\s+/g, '');
  }

  /**
   * 移除字符串中的多余空白字符（多个空白字符替换为单个空格）
   * @param str 字符串
   * @returns 处理后的字符串
   */
  static normalizeWhitespace(str: string): string {
    return str.replace(/\s+/g, ' ').trim();
  }

  /**
   * 生成随机字符串
   * @param length 长度
   * @param chars 字符集，默认为 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
   * @returns 随机字符串
   */
  static random(
    length: number,
    chars: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
  ): string {
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * 生成随机数字字符串
   * @param length 长度
   * @returns 随机数字字符串
   */
  static randomNumeric(length: number): string {
    return this.random(length, '0123456789');
  }

  /**
   * 生成随机字母字符串
   * @param length 长度
   * @returns 随机字母字符串
   */
  static randomAlpha(length: number): string {
    return this.random(
      length,
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    );
  }

  /**
   * 判断字符串是否为空（包括 null、undefined、空字符串、纯空白字符）
   * @param str 字符串
   * @returns 是否为空
   */
  static isEmpty(str: string | null | undefined): boolean {
    return !str || str.trim().length === 0;
  }

  /**
   * 判断字符串是否不为空
   * @param str 字符串
   * @returns 是否不为空
   */
  static isNotEmpty(str: string | null | undefined): boolean {
    return !this.isEmpty(str);
  }

  /**
   * 判断字符串是否为有效的邮箱格式
   * @param str 字符串
   * @returns 是否为有效的邮箱
   */
  static isEmail(str: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(str);
  }

  /**
   * 判断字符串是否为有效的 URL
   * @param str 字符串
   * @returns 是否为有效的 URL
   */
  static isUrl(str: string): boolean {
    try {
      new URL(str);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 判断字符串是否为有效的手机号（中国大陆）
   * @param str 字符串
   * @returns 是否为有效的手机号
   */
  static isPhone(str: string): boolean {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(str);
  }

  /**
   * 提取字符串中的数字
   * @param str 字符串
   * @returns 提取的数字数组
   */
  static extractNumbers(str: string): number[] {
    const matches = str.match(/\d+/g);
    return matches ? matches.map(Number) : [];
  }

  /**
   * 提取字符串中的第一个数字
   * @param str 字符串
   * @returns 第一个数字，如果没有则返回 null
   */
  static extractFirstNumber(str: string): number | null {
    const match = str.match(/\d+/);
    return match ? Number(match[0]) : null;
  }

  /**
   * 移除字符串中的 HTML 标签
   * @param str 字符串
   * @returns 移除 HTML 标签后的字符串
   */
  static stripHtml(str: string): string {
    return str.replace(/<[^>]*>/g, '');
  }

  /**
   * 转义 HTML 特殊字符
   * @param str 字符串
   * @returns 转义后的字符串
   */
  static escapeHtml(str: string): string {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    };
    return str.replace(/[&<>"']/g, (m) => map[m]);
  }

  /**
   * 反转义 HTML 特殊字符
   * @param str 字符串
   * @returns 反转义后的字符串
   */
  static unescapeHtml(str: string): string {
    const map: Record<string, string> = {
      '&amp;': '&',
      '&lt;': '<',
      '&gt;': '>',
      '&quot;': '"',
      '&#039;': "'",
    };
    return str.replace(/&amp;|&lt;|&gt;|&quot;|&#039;/g, (m) => map[m]);
  }

  /**
   * 计算字符串的字节长度（UTF-8 编码）
   * @param str 字符串
   * @returns 字节长度
   */
  static byteLength(str: string): number {
    return new Blob([str]).size;
  }

  /**
   * 按字节长度截断字符串
   * @param str 字符串
   * @param maxByteLength 最大字节长度
   * @param suffix 后缀，默认为 '...'
   * @returns 截断后的字符串
   */
  static truncateByBytes(
    str: string,
    maxByteLength: number,
    suffix: string = '...',
  ): string {
    const suffixBytes = this.byteLength(suffix);
    if (this.byteLength(str) <= maxByteLength) return str;

    let result = '';
    for (let i = 0; i < str.length; i++) {
      const char = str[i];
      const newResult = result + char;
      if (this.byteLength(newResult) + suffixBytes > maxByteLength) {
        break;
      }
      result = newResult;
    }
    return result + suffix;
  }

  /**
   * 将字符串转换为驼峰命名（处理空格、下划线、短横线等分隔符）
   * @param str 字符串
   * @returns 驼峰命名的字符串
   */
  static toCamelCase(str: string): string {
    return str
      .replace(/[-_\s]+(.)?/g, (_, c: string | undefined) =>
        c ? c.toUpperCase() : '',
      )
      .replace(/^[A-Z]/, (c: string) => c.toLowerCase());
  }

  /**
   * 将字符串转换为帕斯卡命名（首字母大写的驼峰命名）
   * @param str 字符串
   * @returns 帕斯卡命名的字符串
   */
  static toPascalCase(str: string): string {
    const camelCase = this.toCamelCase(str);
    return this.capitalize(camelCase);
  }

  /**
   * 将字符串转换为短横线命名（kebab-case）
   * @param str 字符串
   * @returns 短横线命名的字符串
   */
  static toKebabCase(str: string): string {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2')
      .replace(/[\s_]+/g, '-')
      .toLowerCase();
  }

  /**
   * 将字符串转换为下划线命名（snake_case）
   * @param str 字符串
   * @returns 下划线命名的字符串
   */
  static toSnakeCase(str: string): string {
    return str
      .replace(/([a-z])([A-Z])/g, '$1_$2')
      .replace(/[\s-]+/g, '_')
      .toLowerCase();
  }
}
