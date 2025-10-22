type SampleSheet = {
  sheetName: string;
  suffix: number;
};

type FoundOrderSamples = {
  filePath: string;
  fileName: string;
  samples: SampleSheet[];
  selectedIndex: number;
};

export type {SampleSheet, FoundOrderSamples};
