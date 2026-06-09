/**
 * 数据导出工具
 * 支持导出表格数据为 CSV 格式
 */

import { logger } from './logger';

/**
 * 将数据转换为 CSV 格式
 */
function convertToCSV(data: any[], headers: string[], fields: string[]): string {
  // BOM for UTF-8，确保 Excel 正确显示中文
  const BOM = '\uFEFF';

  // 构建 CSV 内容
  const csvRows: string[] = [];

  // 添加表头
  csvRows.push(headers.join(','));

  // 添加数据行
  data.forEach(row => {
    const values = fields.map(field => {
      const value = row[field];
      // 处理包含逗号、引号或换行符的值
      if (value === null || value === undefined) {
        return '';
      }
      const stringValue = String(value);
      if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
        return `"${stringValue.replace(/"/g, '""')}"`;
      }
      return stringValue;
    });
    csvRows.push(values.join(','));
  });

  return BOM + csvRows.join('\n');
}

/**
 * 下载文件
 */
function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

/**
 * 导出表格数据为 CSV
 * @param data 表格数据数组
 * @param headers 表头数组（中文显示名称）
 * @param fields 数据字段数组（对应 data 中的字段名）
 * @param filename 文件名（不含扩展名）
 */
export function exportTableToCSV(
  data: any[],
  headers: string[],
  fields: string[],
  filename: string = 'export'
): void {
  try {
    if (!data || data.length === 0) {
      logger.warn('Export failed: no data', { data, headers, fields });
      return;
    }

    if (headers.length !== fields.length) {
      logger.error('Export failed: headers and fields mismatch', { headers, fields });
      return;
    }

    logger.info('Exporting table data to CSV', {
      rowCount: data.length,
      headers,
      fields,
      filename
    });

    const csvContent = convertToCSV(data, headers, fields);
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '').replace('T', '_');
    const fullFilename = `${filename}_${timestamp}.csv`;

    downloadFile(csvContent, fullFilename, 'text/csv;charset=utf-8;');

    logger.info('Export completed', { filename: fullFilename, rowCount: data.length });
  } catch (error) {
    logger.error('Export failed', { error, data, headers, fields });
  }
}

/**
 * 导出 JSON 数据
 */
export function exportToJSON(data: any, filename: string = 'export'): void {
  try {
    if (!data) {
      logger.warn('Export failed: no data', { data });
      return;
    }

    logger.info('Exporting data to JSON', { filename });

    const jsonContent = JSON.stringify(data, null, 2);
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '').replace('T', '_');
    const fullFilename = `${filename}_${timestamp}.json`;

    downloadFile(jsonContent, fullFilename, 'application/json');

    logger.info('Export completed', { filename: fullFilename });
  } catch (error) {
    logger.error('Export failed', { error, data });
  }
}
