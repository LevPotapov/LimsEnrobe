import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Switch} from 'react-native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import styles from './CalcinationActivity.module.scss';

const CalcinationActivity = () => {
  const {setPointer, setDefault} = useCursor();
  const [calcinationChecked, setCalcinationChecked] = useState(true);

  const onOk = () => {};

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
