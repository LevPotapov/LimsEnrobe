import React, {useState} from 'react';
import {View, Text} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {OrderSearch} from '../../modules/OrderSearch';
import {Sample} from '../../modules/Sample';
import {FoundOrderSamples} from '../../types/sample';
import ACTIVITIES from '../../constants/activities';
import styles from './ActivityScreen.module.scss';

const ActivityScreen = () => {
  const route = useRoute<any>();
  const {activityId} = route.params;

  const [found, setFound] = useState<FoundOrderSamples | null>(null);

  const activity = ACTIVITIES.find(a => a.id === activityId);
  const activityTitle = activity?.title ?? activityId;

  const isOrderActivity =
    activityId === 'preparation-mastic' ||
    activityId === 'preparation-granulats' ||
    activityId === 'nettoyage-calci';

  if (isOrderActivity && !found) {
    return (
      <View style={styles.container}>
        <Text style={styles.activityTitle}>{activityTitle}</Text>
        <OrderSearch onFound={setFound} />
      </View>
    );
  }

  if (isOrderActivity && found) {
    return (
      <View style={styles.container}>
        <Text style={styles.activityTitle}>{activityTitle}</Text>
        {found && <Sample result={found} />}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.activityTitle}>{activityTitle}</Text>
      <Text>Contenu spécifique à cette activité sera ici.</Text>
    </View>
  );
};

export default ActivityScreen;
