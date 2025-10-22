import React from 'react';
import {View, Text} from 'react-native';
import ACTIVITIES from '../../../../constants/activities';
import ActivityCard from '../../ui/ActivityCard/ActivityCard';
import styles from './ActivityTable.module.scss';

const ActivityTable = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Choisissez l'activité</Text>

      <View style={styles.grid}>
        {ACTIVITIES.map(activity => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </View>
    </View>
  );
};

export default ActivityTable;
