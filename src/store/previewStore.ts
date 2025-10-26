import {create} from 'zustand';
import type {SampleData} from '../types/sample';

type PreviewStore = {
  samples: SampleData[];
  add: (sample: SampleData) => void;
  remove: (filePath: string, sheet: string) => void;
  clear: () => void;
};

const usePreviewStore = create<PreviewStore>(set => ({
  samples: [],
  add: sample =>
    set(state => {
      const exists = state.samples.some(
        s => s.filePath === sample.filePath && s.sheet === sample.sheet,
      );
      return exists ? state : {samples: [...state.samples, sample]};
    }),
  remove: (filePath, sheet) =>
    set(state => ({
      samples: state.samples.filter(
        s => !(s.filePath === filePath && s.sheet === sheet),
      ),
    })),
  clear: () => set({samples: []}),
}));

export default usePreviewStore;
