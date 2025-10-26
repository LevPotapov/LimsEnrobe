import {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import styles from './SampleNextButton.module.scss';

type Props = {
  onPress: () => void;
  hint?: string;
};

const SampleNextButton: React.FC<Props> = ({
  onPress,
  hint = 'Passer sans modifications',
}) => {
  const {setPointer, setDefault} = useCursor();
  const [hover, setHover] = useState(false);

  return (
    <View style={styles.container}>
      {hover && <Text style={styles.hint}>{hint}</Text>}
      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        activeOpacity={0.7}
        // @ts-ignore
        onMouseEnter={() => {
          setPointer();
          setHover(true);
        }}
        // @ts-ignore
        onMouseLeave={() => {
          setDefault();
          setHover(false);
        }}>
        <Text style={styles.icon}>→</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SampleNextButton;
