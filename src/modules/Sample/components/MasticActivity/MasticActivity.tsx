import React, {useState, useRef, useEffect} from 'react';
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
import useArchiveBoxStore from '../../store/archiveBoxStore';
import useMasticBoxStore from '../../store/masticBoxStore';
import useCalcinationSwitchStore from '../../store/masticSwitchStore';
import styles from './MasticActivity.module.scss';
import handleMasticOk from './helpers/handleMasticOk';

type Props = {
  dropdownOpen: boolean;
  setDropdownOpen: (open: boolean) => void;
};

const MasticActivity = ({dropdownOpen, setDropdownOpen}: Props) => {
  const {setPointer, setDefault} = useCursor();

  const [petriDishValue, setPetriDishValue] = useState('');
  const [selectedPositionLabel, setSelectedPositionLabel] =
    useState<string>("1-1'");
  const [archiveValue, setArchiveValue] = useState('');
  const [calcinationChecked, setCalcinationChecked] = useState(false);

  const petriRef = useRef<TextInput | null>(null);
  const archiveRef = useRef<TextInput | null>(null);

  const positionOptions = [
    {index: 1, label: "1-1'"},
    {index: 2, label: "2-2'"},
    {index: 3, label: "3-3'"},
    {index: 4, label: "4-4'"},
    {index: 5, label: "5-5'"},
    {index: 6, label: "6-6'"},
    {index: 7, label: "7-7'"},
    {index: 8, label: "8-8'"},
  ];

  const makeSampleKey = (filePath: string, sheet: string) =>
    `${filePath}::${sheet}`;

  // Предзаполнение из стора архива, стора мasticBox и стора свитчера (персистентно)
  useEffect(() => {
    const arch = useArchiveBoxStore.getState().archiveBox;
    if (arch) setArchiveValue(arch);

    const {currentOrder, selectedSample} = useOrderStore.getState();
    if (currentOrder) {
      const src = currentOrder.samples[selectedSample];
      const key = makeSampleKey(src.filePath, src.sheet);
      const savedCalc = useCalcinationSwitchStore.getState().get(key);
      setCalcinationChecked(savedCalc);
    }

    const {currentBox} = useMasticBoxStore.getState();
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
        setPetriDishValue(currentBox.code);
        const freeLabel =
          positionOptions.find(o => o.index === firstFree)?.label ?? "1-1'";
        setSelectedPositionLabel(freeLabel);
      }
    }
  }, []);

  // Автофокус на поле петри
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

    // Сохраняем состояние свитчера для текущего образца и как "последнее значение"
    const {currentOrder, selectedSample} = useOrderStore.getState();
    if (currentOrder) {
      const src = currentOrder.samples[selectedSample];
      const key = makeSampleKey(src.filePath, src.sheet);
      useCalcinationSwitchStore.getState().set(key, calcinationChecked);
    }

    const ok = handleMasticOk({
      petriDishValue,
      archiveValue,
      setPetriDishValue,
      setArchiveValue,
      focusPetri: () => petriRef.current?.focus(),
      focusArchive: () => archiveRef.current?.focus(),
      positionIndex,
      positionOptions,
      setSelectedPositionLabel,
      calcinationChecked,
    });

    if (ok) {
      setDropdownOpen(false);
      const {currentOrder, selectedSample, setSelectedSample, clear} =
        useOrderStore.getState();
      if (currentOrder) {
        const last = currentOrder.samples.length - 1;
        if (selectedSample >= last) {
          clear();
        } else {
          setSelectedSample(selectedSample + 1);
        }
      }
    }
  };

  const onToggleCalcination = (value: boolean) => {
    setCalcinationChecked(value);
    const {currentOrder, selectedSample} = useOrderStore.getState();
    if (!currentOrder) return;
    const src = currentOrder.samples[selectedSample];
    const key = makeSampleKey(src.filePath, src.sheet);
    useCalcinationSwitchStore.getState().set(key, value);
  };

  return (
    <View style={styles.panel}>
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

      <Text style={styles.label}>Boite d'archivage</Text>
      <TextInput
        ref={archiveRef}
        style={styles.input}
        placeholder="Saisissez le numéro de la boite d'archivage"
        value={archiveValue}
        onChangeText={setArchiveValue}
        onSubmitEditing={onOk}
        returnKeyType="done"
      />

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Mise en calcination</Text>
        <View
          // @ts-ignore
          onMouseEnter={setPointer}
          // @ts-ignore
          onMouseLeave={setDefault}>
          <Switch
            value={calcinationChecked}
            onValueChange={onToggleCalcination}
          />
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

export default MasticActivity;
