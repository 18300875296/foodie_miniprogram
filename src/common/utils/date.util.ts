/**
 * 日期工具类
 * 提供日期相关的辅助函数
 *
 * @example
 * ```typescript
 * // 格式化日期
 * const formatted = DateUtil.format(new Date(), 'YYYY-MM-DD');
 * // "2024-01-01"
 * ```
 */
export class DateUtil {
  /**
   * 格式化日期
   * @param date 日期对象或日期字符串
   * @param format 格式化模板，默认为 'YYYY-MM-DD HH:mm:ss'
   * @returns 格式化后的日期字符串
   *
   * @example
   * ```typescript
   * DateUtil.format(new Date(), 'YYYY-MM-DD') // "2024-01-01"
   * DateUtil.format(new Date(), 'YYYY-MM-DD HH:mm:ss') // "2024-01-01 12:00:00"
   * ```
   */
  static format(
    date: Date | string,
    format: string = 'YYYY-MM-DD HH:mm:ss',
  ): string {
    const d = typeof date === 'string' ? new Date(date) : date;

    if (isNaN(d.getTime())) {
      throw new Error('Invalid date');
    }

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const seconds = String(d.getSeconds()).padStart(2, '0');

    return format
      .replace('YYYY', String(year))
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes)
      .replace('ss', seconds);
  }

  /**
   * 获取今天的开始时间（00:00:00）
   * @returns 今天的开始时间
   */
  static startOfToday(): Date {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  }

  /**
   * 获取今天的结束时间（23:59:59.999）
   * @returns 今天的结束时间
   */
  static endOfToday(): Date {
    const now = new Date();
    now.setHours(23, 59, 59, 999);
    return now;
  }

  /**
   * 获取指定日期的开始时间（00:00:00）
   * @param date 日期对象
   * @returns 指定日期的开始时间
   */
  static startOfDay(date: Date): Date {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  /**
   * 获取指定日期的结束时间（23:59:59.999）
   * @param date 日期对象
   * @returns 指定日期的结束时间
   */
  static endOfDay(date: Date): Date {
    const d = new Date(date);
    d.setHours(23, 59, 59, 999);
    return d;
  }

  /**
   * 获取本周的开始时间（周一 00:00:00）
   * @returns 本周的开始时间
   */
  static startOfWeek(): Date {
    const now = new Date();
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1); // 调整为周一
    const monday = new Date(now.setDate(diff));
    monday.setHours(0, 0, 0, 0);
    return monday;
  }

  /**
   * 获取本周的结束时间（周日 23:59:59.999）
   * @returns 本周的结束时间
   */
  static endOfWeek(): Date {
    const now = new Date();
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? 0 : 7); // 调整为周日
    const sunday = new Date(now.setDate(diff));
    sunday.setHours(23, 59, 59, 999);
    return sunday;
  }

  /**
   * 获取本月的开始时间（1号 00:00:00）
   * @returns 本月的开始时间
   */
  static startOfMonth(): Date {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
  }

  /**
   * 获取本月的结束时间（最后一天 23:59:59.999）
   * @returns 本月的结束时间
   */
  static endOfMonth(): Date {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
  }

  /**
   * 获取本年的开始时间（1月1日 00:00:00）
   * @returns 本年的开始时间
   */
  static startOfYear(): Date {
    const now = new Date();
    return new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
  }

  /**
   * 获取本年的结束时间（12月31日 23:59:59.999）
   * @returns 本年的结束时间
   */
  static endOfYear(): Date {
    const now = new Date();
    return new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);
  }

  /**
   * 计算两个日期之间的天数差
   * @param date1 第一个日期
   * @param date2 第二个日期
   * @returns 天数差（正数表示 date2 在 date1 之后）
   */
  static diffInDays(date1: Date, date2: Date): number {
    const diffTime = date2.getTime() - date1.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  }

  /**
   * 计算两个日期之间的小时差
   * @param date1 第一个日期
   * @param date2 第二个日期
   * @returns 小时差（正数表示 date2 在 date1 之后）
   */
  static diffInHours(date1: Date, date2: Date): number {
    const diffTime = date2.getTime() - date1.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60));
  }

  /**
   * 计算两个日期之间的分钟差
   * @param date1 第一个日期
   * @param date2 第二个日期
   * @returns 分钟差（正数表示 date2 在 date1 之后）
   */
  static diffInMinutes(date1: Date, date2: Date): number {
    const diffTime = date2.getTime() - date1.getTime();
    return Math.floor(diffTime / (1000 * 60));
  }

  /**
   * 添加天数
   * @param date 日期对象
   * @param days 要添加的天数（可以是负数）
   * @returns 新的日期对象
   */
  static addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  /**
   * 添加小时
   * @param date 日期对象
   * @param hours 要添加的小时数（可以是负数）
   * @returns 新的日期对象
   */
  static addHours(date: Date, hours: number): Date {
    const result = new Date(date);
    result.setHours(result.getHours() + hours);
    return result;
  }

  /**
   * 添加分钟
   * @param date 日期对象
   * @param minutes 要添加的分钟数（可以是负数）
   * @returns 新的日期对象
   */
  static addMinutes(date: Date, minutes: number): Date {
    const result = new Date(date);
    result.setMinutes(result.getMinutes() + minutes);
    return result;
  }

  /**
   * 判断是否为今天
   * @param date 日期对象
   * @returns 是否为今天
   */
  static isToday(date: Date): boolean {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }

  /**
   * 判断是否为同一天
   * @param date1 第一个日期
   * @param date2 第二个日期
   * @returns 是否为同一天
   */
  static isSameDay(date1: Date, date2: Date): boolean {
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  }

  /**
   * 转换为 ISO 8601 格式字符串
   * @param date 日期对象
   * @returns ISO 8601 格式的日期字符串
   */
  static toISOString(date: Date): string {
    return date.toISOString();
  }

  /**
   * 从 ISO 8601 格式字符串创建日期对象
   * @param isoString ISO 8601 格式的日期字符串
   * @returns 日期对象
   */
  static fromISOString(isoString: string): Date {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) {
      throw new Error('Invalid ISO date string');
    }
    return date;
  }

  /**
   * 获取相对时间描述（如：刚刚、1分钟前、2小时前等）
   * @param date 日期对象
   * @returns 相对时间描述
   */
  static getRelativeTime(date: Date): string {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) {
      return '刚刚';
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
      return `${diffInMinutes}分钟前`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `${diffInHours}小时前`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 30) {
      return `${diffInDays}天前`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
      return `${diffInMonths}个月前`;
    }

    const diffInYears = Math.floor(diffInMonths / 12);
    return `${diffInYears}年前`;
  }
}
