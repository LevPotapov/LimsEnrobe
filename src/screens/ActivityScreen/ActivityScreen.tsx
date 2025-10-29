import {View, Text} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {OrderSearch} from '../../modules/OrderSearch';
import {Sample} from '../../modules/Sample';
import ACTIVITIES from '../../constants/activities';
import styles from './ActivityScreen.module.scss';
import useOrderStore from '../../store/orderStore';
import {useEffect} from 'react';

const ActivityScreen = () => {
  const route = useRoute<any>();
  const {activityId} = route.params;
  const navigation = useNavigation<any>();

  const {currentOrder} = useOrderStore();

  const activity = ACTIVITIES.find(a => a.id === activityId);
  const activityTitle = activity?.title ?? activityId;

  const isOrderActivity =
    activityId === 'preparation-mastic' ||
    activityId === 'calcination' ||
    activityId === 'preparation-granulats' ||
    activityId === 'nettoyage-calci';

  useEffect(() => {
    if (activityId === 'save-changes') {
      navigation.replace('Preview');
    }
  }, [activityId, navigation]);

  if (activityId === 'save-changes') {
    return null;
  }

  if (isOrderActivity && !currentOrder) {
    return (
      <View style={styles.container}>
        <Text style={styles.activityTitle}>{activityTitle}</Text>
        <OrderSearch />
      </View>
    );
  }

  if (isOrderActivity && currentOrder) {
    return (
      <View style={styles.container}>
        <Text style={styles.activityTitle}>{activityTitle}</Text>
        <Sample />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.activityTitle}>{activityTitle}</Text>
      <View style={styles.centeredMessageContainer}>
        <Text style={styles.devMessage}>
          Cette activité est en cours de développement
        </Text>
      </View>
    </View>
  );
};

export default ActivityScreen;
