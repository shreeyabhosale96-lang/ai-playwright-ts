import * as XLSX from 'xlsx';
import path from 'path';

export function readExcel<T>(fileName: string, sheetName: string): T[] {
    const filePath = path.resolve(__dirname, '../test-data', fileName);
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[sheetName];
    if (!sheet) {
        throw new Error(`Sheet "${sheetName}" not found in ${fileName}`);
    }
    // The first row becomes the property names; values are read as text
    return XLSX.utils.sheet_to_json<T>(sheet, { raw: false, defval: '' });
}
