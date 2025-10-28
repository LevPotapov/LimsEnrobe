import {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import styles from './GranulateActivity.module.scss';

type Props = {
  dropdownOpen: boolean;
  setDropdownOpen: (open: boolean) => void;
};

const GranulateActivity = ({dropdownOpen, setDropdownOpen}: Props) => {
  const {setPointer, setDefault} = useCursor();

  const [petriDishValue, setPetriDishValue] = useState('');
  const [selectedPositionLabel, setSelectedPositionLabel] =
    useState<string>('1-2');
  const [calcinationChecked, setCalcinationChecked] = useState(false);

  const positionOptions = [
    {index: 1, label: '1-2'},
    {index: 2, label: '3-4'},
    {index: 3, label: '5-6'},
    {index: 4, label: '7-8'},
  ];

  const onSelectPosition = (label: string) => {
    setSelectedPositionLabel(label);
    setDropdownOpen(false);
  };

  const onOk = () => {};

  return (
    <View style={styles.panel}>
      <Text style={styles.subTitle}>Prise d'essai 1</Text>

      <Text style={styles.label}>Boite de pétri</Text>
      <TextInput
        style={styles.input}
        placeholder="Saisissez le numéro de la boite de pétri"
        value={petriDishValue}
        onChangeText={setPetriDishValue}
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
          <Switch
            value={calcinationChecked}
            onValueChange={setCalcinationChecked}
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

export default GranulateActivity;
