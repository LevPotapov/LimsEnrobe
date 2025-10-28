type SampleData = {
  filePath: string;
  fileName: string;
  orderNumber: string;
  sheet: string;
  masticPreparation: {
    date: string | null;
    operator: string | null;
    archiveBox: string | null;
    petriDish: string | null;
    positions: string | null;
  };
  calcination: {
    date: string | null;
    operator: string | null;
  };
  postCalcinationCleaning: {
    date: string | null;
    operator: string | null;
  };
  granulatePreparation: {
    date: string | null;
    operator: string | null;
    test1: {
      petriDish: string | null;
      positions: string | null;
    };
    test2: {
      petriDish: string | null;
      positions: string | null;
    };
  };
};

type OrderData = {
  filePath: string;
  fileName: string;
  orderNumber: string;
  samples: SampleData[];
};

export type {SampleData, OrderData};
