import {create} from 'zustand';

type ArchiveBoxStore = {
  archiveBox: string | null;
  setArchiveBox: (code: string | null) => void;
  reset: () => void;
};

const useArchiveBoxStore = create<ArchiveBoxStore>(set => ({
  archiveBox: null,
  setArchiveBox: code => set({archiveBox: code}),
  reset: () => set({archiveBox: null}),
}));

export default useArchiveBoxStore;
