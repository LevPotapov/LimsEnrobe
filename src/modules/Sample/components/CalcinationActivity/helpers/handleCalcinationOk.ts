import usePreviewStore from '../../../../../store/previewStore';
import useOrderStore from '../../../../../store/orderStore';
import useUserStore from '../../../../../store/userStore';

const handleCalcinationOk = (): boolean => {
  const orderState = useOrderStore.getState();
  const previewState = usePreviewStore.getState();
  const user = useUserStore.getState().user;

  const currentOrder = orderState.currentOrder;
  const selectedSample = orderState.selectedSample;
  if (!currentOrder) return true;

  const src = currentOrder.samples[selectedSample];
  const operatorUpper = (user?.username ?? '').toUpperCase();
  const nowIso = new Date().toISOString();

  const existing = previewState.samples.find(
    s => s.filePath === src.filePath && s.sheet === src.sheet,
  );

  if (existing) {
    const updated = {
      ...existing,
      calcination: {date: nowIso, operator: operatorUpper},
    };
    usePreviewStore.getState().remove(src.filePath, src.sheet);
    usePreviewStore.getState().add(updated);
  } else {
    const newSample = {
      filePath: src.filePath,
      fileName: src.fileName,
      orderNumber: src.orderNumber,
      sheet: src.sheet,
      masticPreparation: {
        date: null,
        operator: null,
        archiveBox: null,
        petriDish: null,
        positions: null,
      },
      calcination: {date: nowIso, operator: operatorUpper},
      postCalcinationCleaning: {date: null, operator: null},
      granulatePreparation: {
        date: null,
        operator: null,
        test1: {petriDish: null, positions: null},
        test2: {petriDish: null, positions: null},
      },
    };
    usePreviewStore.getState().add(newSample);
  }

  return true;
};

export default handleCalcinationOk;
