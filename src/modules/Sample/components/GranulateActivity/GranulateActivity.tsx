import {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import useOrderStore from '../../../../store/orderStore';
import useGranulateBoxStore from '../../store/granulateBoxStore';
import useGranulateSwitchStore from '../../store/granulateSwitchStore';
import usePreviewStore from '../../../../store/previewStore';
import styles from './GranulateActivity.module.scss';
import handleGranulateOk from './helpers/handleGranulateOk';

type Props = {
  dropdownOpen: boolean;
  setDropdownOpen: (open: boolean) => void;
};

const GranulateActivity = ({dropdownOpen, setDropdownOpen}: Props) => {
  const {setPointer, setDefault} = useCursor();

  const [petriDishValue, setPetriDishValue] = useState('');
  const [selectedPositionLabel, setSelectedPositionLabel] =
    useState<string>('1-2');
  const [switchChecked, setSwitchChecked] = useState(false);
  const [trial, setTrial] = useState<1 | 2>(1);

  const petriRef = useRef<TextInput | null>(null);

  const positionOptions = [
    {index: 1, label: '1-2'},
    {index: 2, label: '3-4'},
    {index: 3, label: '5-6'},
    {index: 4, label: '7-8'},
  ];

  const makeSampleKey = (filePath: string, sheet: string) =>
    `${filePath}::${sheet}`;

  useEffect(() => {
    const {currentOrder, selectedSample} = useOrderStore.getState();

    // Prefill switch from store (persisted)
    if (currentOrder) {
      const src = currentOrder.samples[selectedSample];
      const key = makeSampleKey(src.filePath, src.sheet);
      const saved = useGranulateSwitchStore.getState().get(key);
      setSwitchChecked(saved);
    }

    // Prefill petri from granulateBoxStore (last not full)
    const {currentBox} = useGranulateBoxStore.getState();
    if (currentBox?.code) {
      const size = currentBox.size;
      const positions = currentBox.positions;
      let firstFree: number | null = null;
      for (let i = 1; i <= size; i++) {
        if (!positions[i]) {
          firstFree = i;
          break;
        }
      }
      if (firstFree != null) {
        setPetriDishValue((currentBox.code ?? '').toUpperCase());
        const freeLabel =
          positionOptions.find(o => o.index === firstFree)?.label ?? '1-2';
        setSelectedPositionLabel(freeLabel);
      }
    }

    // Determine trial number: only sample 0 requires two trials
    if (currentOrder) {
      const src = currentOrder.samples[selectedSample];
      const preview = usePreviewStore.getState();
      const existing = preview.samples.find(
        s => s.filePath === src.filePath && s.sheet === src.sheet,
      );
      if (selectedSample === 0) {
        const test1Filled =
          !!existing?.granulatePreparation?.test1?.petriDish ||
          !!existing?.granulatePreparation?.test1?.positions;
        setTrial(test1Filled ? 2 : 1);
      } else {
        setTrial(1);
      }
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      petriRef.current?.focus();
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const onSelectPosition = (label: string) => {
    setSelectedPositionLabel(label);
    setDropdownOpen(false);
  };

  const onOk = () => {
    const selected = positionOptions.find(
      o => o.label === selectedPositionLabel,
    );
    const positionIndex = selected?.index ?? 1;

    const ok = handleGranulateOk({
      petriDishValue,
      setPetriDishValue,
      focusPetri: () => petriRef.current?.focus(),
      positionIndex,
      positionOptions,
      setSelectedPositionLabel,
      trial,
    });

    if (!ok) return;

    setDropdownOpen(false);

    const {currentOrder, selectedSample, setSelectedSample, clear} =
      useOrderStore.getState();

    // If first sample and first trial -> move to trial 2 and prefill next free position
    if (currentOrder && selectedSample === 0 && trial === 1) {
      setTrial(2);

      // Prefill next free position from box
      const {currentBox} = useGranulateBoxStore.getState();
      if (currentBox?.code) {
        const size = currentBox.size;
        const positions = currentBox.positions;
        let firstFree: number | null = null;
        for (let i = 1; i <= size; i++) {
          if (!positions[i]) {
            firstFree = i;
            break;
          }
        }
        if (firstFree != null) {
          const freeLabel =
            positionOptions.find(o => o.index === firstFree)?.label ?? '1-2';
          setSelectedPositionLabel(freeLabel);
        }
      }
      return;
    }

    // Otherwise go to next sample or back to search
    if (currentOrder) {
      const last = currentOrder.samples.length - 1;
      if (selectedSample >= last) {
        clear();
      } else {
        setSelectedSample(selectedSample + 1);
      }
    }
  };

  const onToggleSwitch = (value: boolean) => {
    setSwitchChecked(value);
    const {currentOrder, selectedSample} = useOrderStore.getState();
    if (!currentOrder) return;
    const src = currentOrder.samples[selectedSample];
    const key = makeSampleKey(src.filePath, src.sheet);
    useGranulateSwitchStore.getState().set(key, value);
  };

  return (
    <View style={styles.panel}>
      <Text style={styles.subTitle}>{`Prise d'essai ${trial}`}</Text>

      <Text style={styles.label}>Boite de pétri</Text>
      <TextInput
        ref={petriRef}
        style={styles.input}
        placeholder="Saisissez le numéro de la boite de pétri"
        value={petriDishValue}
        onChangeText={setPetriDishValue}
        autoFocus
        onSubmitEditing={onOk}
        returnKeyType="done"
      />

      <Text style={styles.label}>Positions</Text>
      <View style={styles.dropdownWrap}>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setDropdownOpen(!dropdownOpen)}
          activeOpacity={0.7}
          // @ts-ignore
          onMouseEnter={setPointer}
          // @ts-ignore
          onMouseLeave={setDefault}>
          <Text style={styles.dropdownText}>{selectedPositionLabel}</Text>
          <Text style={styles.dropdownIcon}>▾</Text>
        </TouchableOpacity>

        {dropdownOpen && (
          <View style={styles.dropdownMenu}>
            <ScrollView
              style={styles.dropdownScroll}
              nestedScrollEnabled={true}
              showsVerticalScrollIndicator={true}>
              {positionOptions.map(opt => (
                <TouchableOpacity
                  key={opt.index}
                  style={styles.option}
                  onPress={() => onSelectPosition(opt.label)}
                  activeOpacity={0.7}
                  // @ts-ignore
                  onMouseEnter={setPointer}
                  // @ts-ignore
                  onMouseLeave={setDefault}>
                  <Text style={styles.optionText}>{opt.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Nettoyage après calcination</Text>
        <View
          // @ts-ignore
          onMouseEnter={setPointer}
          // @ts-ignore
          onMouseLeave={setDefault}>
          <Switch value={switchChecked} onValueChange={onToggleSwitch} />
        </View>
      </View>

      <TouchableOpacity
        style={styles.buttonOk}
        onPress={onOk}
        activeOpacity={0.8}
        // @ts-ignore
        onMouseEnter={setPointer}
        // @ts-ignore
        onMouseLeave={setDefault}>
        <Text style={styles.buttonOkText}>OK</Text>
      </TouchableOpacity>
    </View>
  );
};

export default GranulateActivity;
