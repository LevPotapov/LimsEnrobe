import {create} from 'zustand';
import type {OrderData} from '../types/sample';

type OrderStore = {
  currentOrder: OrderData | null;
  selectedSample: number;
  setOrder: (order: OrderData) => void;
  setSelectedSample: (index: number) => void;
  clear: () => void;
};

const useOrderStore = create<OrderStore>(set => ({
  currentOrder: null,
  selectedSample: 0,
  setOrder: order => set({currentOrder: order, selectedSample: 0}),
  setSelectedSample: index => set({selectedSample: index}),
  clear: () => set({currentOrder: null, selectedSample: 0}),
}));

export default useOrderStore;
