import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import styles from './BackButton.module.scss';

const BackButton = () => {
  const navigation = useNavigation<any>();
  const {setPointer, setDefault} = useCursor();

  return (
    <TouchableOpacity
      style={styles.backButton}
      onPress={() => navigation.goBack()}
      activeOpacity={0.7}
      // @ts-ignore
      onMouseEnter={setPointer}
      // @ts-ignore
      onMouseLeave={setDefault}>
      <Text style={styles.backIcon}>←</Text>
    </TouchableOpacity>
  );
};

export default BackButton;
