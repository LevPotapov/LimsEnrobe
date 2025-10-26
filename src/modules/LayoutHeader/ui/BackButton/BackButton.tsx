import {TouchableOpacity, Text} from 'react-native';
import {useNavigation, useNavigationState} from '@react-navigation/native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import useOrderStore from '../../../../store/orderStore';
import styles from './BackButton.module.scss';

const BackButton = () => {
  const navigation = useNavigation<any>();
  const {setPointer, setDefault} = useCursor();
  const routeName = useNavigationState(
    state => state.routes[state.index]?.name,
  );
  const {currentOrder, clear} = useOrderStore();

  const handlePress = () => {
    if (routeName === 'ActivityScreen' && currentOrder) {
      clear();
      return;
    }
    navigation.goBack();
  };

  return (
    <TouchableOpacity
      style={styles.backButton}
      onPress={handlePress}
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
