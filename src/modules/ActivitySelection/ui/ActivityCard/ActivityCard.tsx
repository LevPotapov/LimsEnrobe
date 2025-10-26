import {useState} from 'react';
import {TouchableOpacity, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Activity from '../../../../types/activity';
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

  const IconComp =
    activity.iconSet === 'MaterialCommunityIcons'
      ? MaterialCommunityIcons
      : MaterialIcons;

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
      <IconComp
        name={activity.icon}
        size={32}
        color={activity.color}
        style={styles.icon}
      />
      <Text style={[styles.title, {color: activity.color}]}>
        {activity.title}
      </Text>
    </TouchableOpacity>
  );
}
