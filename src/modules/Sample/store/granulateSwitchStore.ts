import {create} from 'zustand';

type GranulateSwitchStore = {
  states: Record<string, boolean>;
  lastValue: boolean;
  get: (key: string) => boolean;
  set: (key: string, value: boolean) => void;
  clear: () => void;
};

const useGranulateSwitchStore = create<GranulateSwitchStore>((set, get) => ({
  states: {},
  lastValue: false,

  get: (key: string) => {
    const s = get();
    return key in s.states ? s.states[key] : s.lastValue;
  },

  set: (key: string, value: boolean) =>
    set(state => ({
      states: {...state.states, [key]: value},
      lastValue: value,
    })),

  clear: () => set({states: {}, lastValue: false}),
}));

export default useGranulateSwitchStore;
