import * as RNFS from '@dr.pogodin/react-native-fs';
import * as XLSX from 'xlsx';
import {EXCEL_EXTENSIONS} from '../constants/paths';
import {SampleSheet} from '../../../types/sample';

const isExcelFile = (fileName: string): boolean => {
  const lowerFileName = fileName.toLowerCase();
  return EXCEL_EXTENSIONS.some(ext => lowerFileName.endsWith(ext));
};

const extractSuffixFromFile = (fileName: string): string | null => {
  const fileNameWithoutExt = fileName.replace(/\.[^.]+$/, '').trim();
  const lastDashIndex = fileNameWithoutExt.lastIndexOf('-');
  if (lastDashIndex !== -1) {
    const suffixCandidate = fileNameWithoutExt.slice(lastDashIndex + 1);
    const digitsMatch = suffixCandidate.match(/^(\d{1,8})\b/);
    if (digitsMatch) {
      return digitsMatch[1];
    }
  }
  const tailDigits = fileNameWithoutExt.match(/(\d{1,8})$/);
  return tailDigits ? tailDigits[1] : null;
};

const extractSuffixFromSheet = (sheetName: string): number | null => {
  const match = sheetName.match(/-(\d+)$/);
  return match ? parseInt(match[1], 10) : null;
};

const isSearchedFile = (fileName: string, expectedSuffix: string): boolean => {
  const actualSuffix = extractSuffixFromFile(fileName);
  const match = !!actualSuffix && actualSuffix === expectedSuffix;
  return match;
};

const readExcelFile = async (filePath: string): Promise<XLSX.WorkBook> => {
  const base64 = await RNFS.readFile(filePath, 'base64');
  const bytes = require('base64-js').toByteArray(base64);
  return XLSX.read(bytes, {type: 'array'});
};

const getSortedSampleSheets = (workbook: XLSX.WorkBook): SampleSheet[] => {
  const sheetNames = workbook.SheetNames;
  const sampleSheets = sheetNames
    .filter(sheetName => /^IT\d+-\d+$/.test(sheetName))
    .map(sheetName => {
      const numericSuffix = extractSuffixFromSheet(sheetName);
      return numericSuffix != null ? {sheetName, suffix: numericSuffix} : null;
    })
    .filter((v): v is SampleSheet => Boolean(v));

  if (sampleSheets.length === 0) {
    const firstSheetName = sheetNames[0];
    return firstSheetName ? [{sheetName: firstSheetName, suffix: 0}] : [];
  }

  sampleSheets.sort((a, b) => a.suffix - b.suffix);

  return sampleSheets;
};

const joinPath = (dir: string, name: string) =>
  dir.replace(/[\\/]+$/, '') + '\\' + name;

export {
  isExcelFile,
  isSearchedFile,
  readExcelFile,
  getSortedSampleSheets,
  joinPath,
};
