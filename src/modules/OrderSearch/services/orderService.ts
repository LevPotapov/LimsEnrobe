import * as RNFS from '@dr.pogodin/react-native-fs';
import * as XLSX from 'xlsx';
import {SEARCH_ROOTS} from '../constants/paths';
import {OrderData, SampleData} from '../../../types/sample';
import {
  isExcelFile,
  isSearchedFile,
  joinPath,
  readExcelFile,
  getSortedSampleSheets,
} from '../helpers/orderHelpers';

type FoundFile = {
  filePath: string;
  fileName: string;
};

// BFS search in local FS
const searchInLocalFileSystem = async (
  rootPath: string,
  searchSuffix: string,
  signal: AbortSignal,
): Promise<FoundFile | null> => {
  if (signal.aborted) return null;
  const directoriesToVisit = [{path: rootPath, depth: 0}];
  const visitedDirectories = new Set<string>();

  while (directoriesToVisit.length > 0) {
    if (signal.aborted) return null;
    const {path: directoryPath, depth} = directoriesToVisit.shift()!;
    if (depth > 4) {
      continue;
    }
    if (visitedDirectories.has(directoryPath)) continue;
    visitedDirectories.add(directoryPath);

    try {
      const currentDirectoryEntries = await RNFS.readdir(directoryPath);
      const potentialFiles: string[] = [];
      const subDirs: string[] = [];

      for (const entryName of currentDirectoryEntries) {
        if (!entryName.includes(searchSuffix)) {
          if (!entryName.includes('.')) subDirs.push(entryName);
          continue;
        }
        if (isExcelFile(entryName)) {
          potentialFiles.push(entryName);
        } else if (!entryName.includes('.')) {
          subDirs.push(entryName);
        }
      }

      for (let i = 0; i < potentialFiles.length; i += 50) {
        if (signal.aborted) return null;
        const batch = potentialFiles.slice(i, i + 50);
        const fileChecks = batch.map(async entryName => {
          const entryPath = joinPath(directoryPath, entryName);
          try {
            const stat = await RNFS.stat(entryPath);
            if (stat.isFile() && isSearchedFile(entryName, searchSuffix)) {
              return {
                filePath: entryPath,
                fileName: entryName,
              } as FoundFile;
            }
            return null;
          } catch (_statError: any) {
            return null;
          }
        });

        const results = await Promise.all(fileChecks);
        for (const result of results) {
          if (result) return result;
        }
      }

      for (const entryName of subDirs) {
        if (signal.aborted) return null;
        const entryPath = joinPath(directoryPath, entryName);
        try {
          const stat = await RNFS.stat(entryPath);
          if (stat.isDirectory()) {
            directoriesToVisit.push({path: entryPath, depth: depth + 1});
          }
        } catch (_statError: any) {}
      }
    } catch (_readError: any) {}
  }
  return null;
};

const searchInSharePoint = async (
  _rootPath: string,
  _searchSuffix: string,
  signal: AbortSignal,
): Promise<FoundFile | null> => {
  if (signal.aborted) return null;
  return null;
};

const searchOrderBySuffix = async (
  searchSuffix: string,
  signal: AbortSignal,
): Promise<FoundFile | null> => {
  for (const rootPath of SEARCH_ROOTS) {
    if (signal.aborted) return null;
    if (rootPath.startsWith('sharepoint://')) {
      const spMatch = await searchInSharePoint(rootPath, searchSuffix, signal);
      if (spMatch) return spMatch;
    } else {
      const fsMatch = await searchInLocalFileSystem(
        rootPath,
        searchSuffix,
        signal,
      );
      if (fsMatch) return fsMatch;
    }
  }
  return null;
};

const getCellText = (
  sheet: XLSX.WorkSheet | undefined,
  addr: string,
): string | null => {
  if (!sheet) return null;
  const cell = (sheet as any)[addr];
  if (!cell) return null;
  if (cell.w != null && String(cell.w).trim() !== '') return String(cell.w);
  if (cell.v != null && String(cell.v).trim() !== '') return String(cell.v);
  return null;
};

const buildOrderData = async (
  filePath: string,
  fileName: string,
): Promise<OrderData> => {
  const orderData = await readExcelFile(filePath);
  const sheetNames = getSortedSampleSheets(orderData);

  let orderNumber =
    (sheetNames.length
      ? getCellText(orderData.Sheets[sheetNames[0]], 'C1')
      : null) ?? null;

  if (!orderNumber || String(orderNumber).trim() === '') {
    for (const name of sheetNames) {
      const v = getCellText(orderData.Sheets[name], 'C1');
      if (v && String(v).trim() !== '') {
        orderNumber = String(v).trim();
        break;
      }
    }
  }
  if (!orderNumber) {
    orderNumber = fileName.replace(/\.[^.]+$/, '');
  } else {
    orderNumber = String(orderNumber).trim();
  }

  const samples: SampleData[] = sheetNames.map(name => {
    const ws = orderData.Sheets[name];
    return {
      filePath,
      fileName,
      orderNumber,
      sheet: name,
      masticPreparation: {
        date: getCellText(ws, 'E12'),
        operator: getCellText(ws, 'E13'),
        archiveBox: getCellText(ws, 'E14'),
        petriDish: getCellText(ws, 'E27'),
        positions: getCellText(ws, 'F27'),
      },
      calcination: {
        date: getCellText(ws, 'E16'),
        operator: getCellText(ws, 'E17'),
      },
      postCalcinationCleaning: {
        date: getCellText(ws, 'J18'),
        operator: getCellText(ws, 'J19'),
      },
      granulatePreparation: {
        date: getCellText(ws, 'E20'),
        operator: getCellText(ws, 'E21'),
        test1: {
          petriDish: getCellText(ws, 'E30'),
          positions: getCellText(ws, 'F30'),
        },
        test2: {
          petriDish: getCellText(ws, 'E31'),
          positions: getCellText(ws, 'F31'),
        },
      },
    };
  });

  return {filePath, fileName, orderNumber, samples};
};
export {searchOrderBySuffix, buildOrderData};
