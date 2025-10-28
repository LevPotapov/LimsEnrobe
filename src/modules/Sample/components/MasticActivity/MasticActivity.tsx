import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import styles from './MasticActivity.module.scss';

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

  const onSelectPosition = (label: string) => {
    setSelectedPositionLabel(label);
    setDropdownOpen(false);
  };

  const onOk = () => {};

  return (
    <View style={styles.panel}>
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

      <Text style={styles.label}>Boite d'archivage</Text>
      <TextInput
        style={styles.input}
        placeholder="Saisissez le numéro de la boite d'archivage"
        value={archiveValue}
        onChangeText={setArchiveValue}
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

export default MasticActivity;
