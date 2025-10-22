import * as RNFS from '@dr.pogodin/react-native-fs';
import {SEARCH_ROOTS} from '../constants/paths';
import {OrderMatch} from '../types/order';
import {SampleSheet} from '../../../types/sample';
import {
  isExcelFile,
  isSearchedFile,
  joinPath,
  readExcelFile,
  getSortedSampleSheets,
} from '../helpers/orderHelpers';

// Recherche en largeur (BFS) du premier fichier matching
const searchInLocalFileSystem = async (
  rootPath: string,
  searchSuffix: string,
  signal: AbortSignal,
): Promise<OrderMatch | null> => {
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
      const potentialFiles = [];
      const subDirs = [];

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
                suffix: searchSuffix,
              };
            }
            return null;
          } catch (statError: any) {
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
        } catch (statError: any) {
          console.error(
            'Stat error on ' + entryPath + ': ' + statError.message,
          );
        }
      }
    } catch (readError: any) {
      console.error(
        'Readdir error on ' + directoryPath + ': ' + readError.message,
      );
    }
  }
  return null;
};

const searchInSharePoint = async (
  _rootPath: string,
  _searchSuffix: string,
  signal: AbortSignal,
): Promise<OrderMatch | null> => {
  if (signal.aborted) return null;
  // implémenter via Microsoft Graph / SharePoint API
  return null;
};

// Recherche d'un fichier par suffix
const searchOrderBySuffix = async (
  searchSuffix: string,
  signal: AbortSignal,
): Promise<OrderMatch | null> => {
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

// Extraction et tri des sheets d'échantillons
const extractSampleSheets = async (
  filePath: string,
): Promise<SampleSheet[] | null> => {
  try {
    const workbook = await readExcelFile(filePath);
    const sampleSheets = getSortedSampleSheets(workbook);
    return sampleSheets;
  } catch (error: any) {
    console.error(
      'Error extracting sample sheets from ' + filePath + ': ' + error.message,
    );
    return null;
  }
};

export {searchOrderBySuffix, extractSampleSheets};
