import * as RNFS from '@dr.pogodin/react-native-fs';
import XlsxPopulate from 'xlsx-populate';
import {Buffer} from 'buffer';
import type {SampleData} from '../../../types/sample';

const ADDR = {
  mastic: {
    date: 'E12',
    operator: 'E13',
    archiveBox: 'E14',
    petriDish: 'E27',
    positions: 'F27',
  },
  calcination: {
    date: 'E16',
    operator: 'E17',
  },
  cleaning: {
    date: 'J18',
    operator: 'J19',
  },
  granulate: {
    date: 'E20',
    operator: 'E21',
    test1: {petriDish: 'E30', positions: 'F30'},
    test2: {petriDish: 'E31', positions: 'F31'},
  },
};

const mapPosition = (val: string | null): string | null => {
  if (!val) return null;
  switch (val) {
    case '1-2':
      return "1-1'"; // 1-1'
    case '3-4':
      return "2-2'"; // 2-2'
    case '5-6':
      return "3-3'"; // 3-3'
    case '7-8':
      return "4-4'"; // 4-4'
    default:
      return val;
  }
};

const setCell = (
  sheet: any,
  addr: string,
  val: string | null,
  isDate: boolean = false,
  isTextPrefix: boolean = false,
) => {
  if (val == null || val === '') return;
  const cell = sheet.cell(addr);
  let cellValue: any = val;

  if (isDate) {
    const date = new Date(val);
    if (!isNaN(date.getTime())) {
      cellValue = date;
      cell.value(cellValue);
      return;
    }
  }

  if (isTextPrefix) {
    // Set cell format to text to preserve values with apostrophes
    // For dropdown lists, values must match exactly
    cell.style('numberFormat', '@');
    // Set value as string directly to ensure exact match with dropdown options
    cell.value(String(cellValue));
  } else {
    cell.value(cellValue);
  }
};

const savePreview = async (samples: SampleData[]): Promise<void> => {
  if (!samples || samples.length === 0) {
    return;
  }

  const byFile = samples.reduce<Record<string, SampleData[]>>((acc, s) => {
    if (!acc[s.filePath]) {
      acc[s.filePath] = [];
    }
    acc[s.filePath].push(s);
    return acc;
  }, {});

  for (const [filePath, list] of Object.entries(byFile)) {
    try {
      const buffer = await RNFS.readFile(filePath, 'base64');
      const workbook = await XlsxPopulate.fromDataAsync(
        Buffer.from(buffer, 'base64'),
      );

      for (const s of list) {
        const sheet = workbook.sheet(s.sheet);
        if (!sheet) continue;

        if (s.masticPreparation) {
          setCell(sheet, ADDR.mastic.date, s.masticPreparation.date, true);
          setCell(sheet, ADDR.mastic.operator, s.masticPreparation.operator);
          setCell(
            sheet,
            ADDR.mastic.archiveBox,
            s.masticPreparation.archiveBox,
          );
          setCell(
            sheet,
            ADDR.mastic.petriDish,
            s.masticPreparation.petriDish,
            false,
            true,
          );
          setCell(
            sheet,
            ADDR.mastic.positions,
            mapPosition(s.masticPreparation.positions),
            false,
            true,
          );
        }

        if (s.calcination) {
          setCell(sheet, ADDR.calcination.date, s.calcination.date, true);
          setCell(sheet, ADDR.calcination.operator, s.calcination.operator);
        }

        if (s.postCalcinationCleaning) {
          setCell(
            sheet,
            ADDR.cleaning.date,
            s.postCalcinationCleaning.date,
            true,
          );
          setCell(
            sheet,
            ADDR.cleaning.operator,
            s.postCalcinationCleaning.operator,
          );
        }

        if (s.granulatePreparation) {
          setCell(
            sheet,
            ADDR.granulate.date,
            s.granulatePreparation.date,
            true,
          );
          setCell(
            sheet,
            ADDR.granulate.operator,
            s.granulatePreparation.operator,
          );
          if (s.granulatePreparation.test1) {
            setCell(
              sheet,
              ADDR.granulate.test1.petriDish,
              s.granulatePreparation.test1.petriDish,
              false,
              true,
            );
            setCell(
              sheet,
              ADDR.granulate.test1.positions,
              mapPosition(s.granulatePreparation.test1.positions),
              false,
              true,
            );
          }
          if (s.granulatePreparation.test2) {
            setCell(
              sheet,
              ADDR.granulate.test2.petriDish,
              s.granulatePreparation.test2.petriDish,
              false,
              true,
            );
            setCell(
              sheet,
              ADDR.granulate.test2.positions,
              mapPosition(s.granulatePreparation.test2.positions),
              false,
              true,
            );
          }
        }
      }

      const outputBuffer = await workbook.outputAsync();
      const outBase64 = outputBuffer.toString('base64');
      await RNFS.writeFile(filePath, outBase64, 'base64');
    } catch (error) {
      console.error('Error saving file:', filePath, error);
      throw new Error(
        `Failed to save file ${filePath}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  }
};

export default savePreview;
