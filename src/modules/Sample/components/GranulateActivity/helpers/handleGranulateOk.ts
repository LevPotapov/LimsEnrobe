import {Alert} from 'react-native';
import useGranulateBoxStore from '../../../store/granulateBoxStore';
import usePreviewStore from '../../../../../store/previewStore';
import useOrderStore from '../../../../../store/orderStore';
import useUserStore from '../../../../../store/userStore';

type PositionOption = {index: number; label: string};

type Params = {
  petriDishValue: string;
  setPetriDishValue: (v: string) => void;
  focusPetri: () => void;

  positionIndex: number;
  positionOptions: PositionOption[];
  setSelectedPositionLabel: (label: string) => void;

  trial: number; // 1 или 2
  switchChecked: boolean;
};

const createEmptyPositions = (size: number): Record<number, boolean> => {
  const positions: Record<number, boolean> = {};
  for (let i = 1; i <= size; i++) positions[i] = false;
  return positions;
};

const defaultLabel = (options: PositionOption[]) =>
  options.find(o => o.index === 1)?.label ?? '1-2';

const handleGranulateOk = ({
  petriDishValue,
  setPetriDishValue,
  focusPetri,
  positionIndex,
  positionOptions,
  setSelectedPositionLabel,
  trial,
  switchChecked,
}: Params): boolean => {
  const petriUpper = petriDishValue.trim().toUpperCase();

  if (!petriUpper) {
    Alert.alert('Champs requis', 'Veuillez renseigner la boite de pétri', [
      {text: 'OK', onPress: focusPetri},
    ]);
    return false;
  }

  if (petriDishValue !== petriUpper) setPetriDishValue(petriUpper);

  const boxApi = useGranulateBoxStore;
  const boxState = boxApi.getState();

  // Запрещаем повторное использование полностью заполненной коробки
  const completedForCode = boxState.completedBoxes.find(
    b => (b.code ?? '').toUpperCase() === petriUpper,
  );
  if (completedForCode) {
    Alert.alert(
      'Boite pleine',
      'Cette boite est déjà remplie. Veuillez en choisir une autre.',
      [{text: 'OK', onPress: focusPetri}],
    );
    setPetriDishValue('');
    setSelectedPositionLabel(defaultLabel(positionOptions));
    return false;
  }

  // Привязать/инициализировать текущую коробку к коду (UPPERCASE)
  const current = boxState.currentBox;
  if (current.code == null) {
    boxState.setBoxCode(petriUpper);
  } else if ((current.code ?? '').toUpperCase() !== petriUpper) {
    boxApi.setState({
      currentBox: {
        size: current.size,
        code: petriUpper,
        positions: createEmptyPositions(current.size),
        createdAt: Date.now(),
      },
    });
  }

  const after = boxApi.getState().currentBox;
  const size = after.size;
  const idx = Math.max(1, Math.min(positionIndex, size));

  // Если позиция занята → выбрать первую свободную; если нет свободных → коробка полна
  if (after.positions[idx]) {
    let firstFree: number | null = null;
    for (let i = 1; i <= size; i++) {
      if (!after.positions[i]) {
        firstFree = i;
        break;
      }
    }

    if (firstFree == null) {
      Alert.alert(
        'Boite pleine',
        'Cette boite est déjà remplie. Veuillez en choisir une autre.',
        [{text: 'OK', onPress: focusPetri}],
      );
      setPetriDishValue('');
      setSelectedPositionLabel(defaultLabel(positionOptions));
      return false;
    }

    const freeLabel =
      positionOptions.find(o => o.index === firstFree)?.label ??
      String(firstFree);

    Alert.alert(
      'Position occupée',
      `La position sélectionnée est déjà occupée. Passage à ${freeLabel}.`,
    );
    setSelectedPositionLabel(freeLabel);
    return false;
  }

  // Помечаем позицию занятой (стор сам финализирует коробку, если заполнена)
  useGranulateBoxStore.getState().fillPosition(idx);

  const positionLabel =
    positionOptions.find(o => o.index === idx)?.label ?? String(idx);

  // Обновляем/создаём запись в previewStore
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

  const shouldUpdateCleaning = trial === 1 && switchChecked;

  if (existing) {
    const updated =
      trial === 1
        ? {
            ...existing,
            granulatePreparation: {
              date: nowIso,
              operator: operatorUpper,
              test1: {petriDish: petriUpper, positions: positionLabel},
              test2: existing.granulatePreparation?.test2 ?? {
                petriDish: null,
                positions: null,
              },
            },
            postCalcinationCleaning: shouldUpdateCleaning
              ? {date: nowIso, operator: operatorUpper}
              : existing.postCalcinationCleaning ?? {
                  date: null,
                  operator: null,
                },
          }
        : {
            ...existing,
            granulatePreparation: {
              date: existing.granulatePreparation?.date ?? null,
              operator: existing.granulatePreparation?.operator ?? null,
              test1: existing.granulatePreparation?.test1 ?? {
                petriDish: null,
                positions: null,
              },
              test2: {petriDish: petriUpper, positions: positionLabel},
            },
          };

    usePreviewStore.getState().remove(src.filePath, src.sheet);
    usePreviewStore.getState().add(updated);
    return true;
  }

  if (trial === 1) {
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
      calcination: {date: null, operator: null},
      postCalcinationCleaning: shouldUpdateCleaning
        ? {date: nowIso, operator: operatorUpper}
        : {date: null, operator: null},
      granulatePreparation: {
        date: nowIso,
        operator: operatorUpper,
        test1: {petriDish: petriUpper, positions: positionLabel},
        test2: {petriDish: null, positions: null},
      },
    };
    usePreviewStore.getState().add(newSample);
  } else if (trial === 2) {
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
      calcination: {date: null, operator: null},
      postCalcinationCleaning: {date: null, operator: null},
      granulatePreparation: {
        date: nowIso,
        operator: operatorUpper,
        test1: {petriDish: null, positions: null},
        test2: {petriDish: petriUpper, positions: positionLabel},
      },
    };
    usePreviewStore.getState().add(newSample);
  }

  return true;
};

export default handleGranulateOk;
