import {useCallback} from 'react';
import {ActivityTable} from '../../modules/ActivitySelection';
import {useFocusEffect} from '@react-navigation/native';
import useOrderStore from '../../store/orderStore';

const ActivitySelectionScreen = () => {
  const clear = useOrderStore(s => s.clear);

  useFocusEffect(
    useCallback(() => {
      clear();
    }, [clear]),
  );

  return <ActivityTable />;
};

export default ActivitySelectionScreen;
