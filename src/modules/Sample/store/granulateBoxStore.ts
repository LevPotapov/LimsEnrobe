import {create} from 'zustand';

type Box = {
  size: number;
  code: string | null;
  positions: Record<number, boolean>;
  createdAt: number;
};

type GranulateBoxStore = {
  currentBox: Box;
  completedBoxes: Box[];
  setBoxCode: (code: string | null) => void;
  fillPosition: (index: number) => void;
  completeCurrentBox: () => void;
  reset: () => void;
};

const SIZE = 4;

const createEmptyBox = (size: number): Box => {
  const positions: Record<number, boolean> = {};
  for (let i = 1; i <= size; i++) positions[i] = false;
  return {
    size,
    code: null,
    positions,
    createdAt: Date.now(),
  };
};

const useGranulateBoxStore = create<GranulateBoxStore>((set, get) => ({
  currentBox: createEmptyBox(SIZE),
  completedBoxes: [],

  setBoxCode: (code: string | null) =>
    set(state => ({
      currentBox: {...state.currentBox, code},
    })),

  fillPosition: (index: number) =>
    set(state => {
      const box = state.currentBox;
      if (index < 1 || index > box.size) return state;
      if (box.positions[index]) return state;

      const positions = {...box.positions, [index]: true};
      const isFull = Object.values(positions).every(Boolean);

      if (isFull) {
        const finalized: Box = {...box, positions};
        return {
          completedBoxes: [...state.completedBoxes, finalized],
          currentBox: createEmptyBox(box.size),
        };
      }

      return {
        currentBox: {...box, positions},
      };
    }),

  completeCurrentBox: () =>
    set(state => {
      const box = state.currentBox;
      return {
        completedBoxes: [...state.completedBoxes, box],
        currentBox: createEmptyBox(box.size),
      };
    }),

  reset: () =>
    set({
      currentBox: createEmptyBox(SIZE),
      completedBoxes: [],
    }),
}));

export default useGranulateBoxStore;
