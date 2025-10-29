import {useState} from 'react';
import {View, Text, TouchableOpacity, Switch} from 'react-native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import styles from './CalcinationActivity.module.scss';
import handleCalcinationOk from './helpers/handleCalcinationOk';
import useOrderStore from '../../../../store/orderStore';

const CalcinationActivity = () => {
  const {setPointer, setDefault} = useCursor();
  const [calcinationChecked, setCalcinationChecked] = useState(true);

  const onOk = () => {
    const ok = handleCalcinationOk();
    if (ok) {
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

  return (
    <View style={styles.panel}>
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

export default CalcinationActivity;
