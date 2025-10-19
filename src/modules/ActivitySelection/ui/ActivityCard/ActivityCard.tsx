import React, {useState} from 'react';
import {TouchableOpacity, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Activity from '../../types/activity';
import styles from './ActivityCard.module.scss';

type ActivityCardProps = {
  activity: Activity;
};

export default function ActivityCard({activity}: ActivityCardProps) {
  const navigation = useNavigation<any>();
  const {setPointer, setDefault} = useCursor();
  const [hover, setHover] = useState(false);

  const handlePress = () => {
    navigation.navigate('ActivityScreen', {
      activityId: activity.id,
    });
  };

  return (
    <TouchableOpacity
      style={[
        styles.card,
        hover && styles.cardHover,
        {borderColor: activity.color},
      ]}
      onPress={handlePress}
      activeOpacity={0.8}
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
      <MaterialIcons
        name={activity.icon}
        size={40}
        color={activity.color}
        style={styles.icon}
      />
      <Text style={[styles.title, {color: activity.color}]}>
        {activity.title}
      </Text>
    </TouchableOpacity>
  );
}
