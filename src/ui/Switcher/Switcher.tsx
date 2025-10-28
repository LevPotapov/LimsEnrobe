import React, {useEffect, useRef} from 'react';
import {View, Animated, Platform} from 'react-native';
import {CursorModule} from '@levpotapov/react-native-windows-cursor';
import styles from './Switcher.module.scss';

type SwitcherProps = {
  value: boolean;
  onPress: () => void;
};

const Switcher = ({value, onPress}: SwitcherProps) => {
  const translateX = useRef(new Animated.Value(value ? 27 : 0)).current;
  const colorAnim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: value ? 27 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(colorAnim, {
        toValue: value ? 1 : 0,
        duration: 150,
        useNativeDriver: false,
      }),
    ]).start();
  }, [value, translateX]);

  const backgroundColor = colorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#e9ecef', '#20368c'],
  });

  const borderColor = colorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#ccd2e0', '#20368c'],
  });

  const handleMouseEnter = () => {
    if (Platform.OS === 'windows' && CursorModule) {
      CursorModule.SetPointer();
    }
  };

  const handleMouseLeave = () => {
    if (Platform.OS === 'windows' && CursorModule) {
      CursorModule.SetDefault();
    }
  };

  return (
    <View
      // @ts-ignore - Windows specific
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onStartShouldSetResponder={() => true}
      onResponderRelease={onPress}>
      <Animated.View
        style={[
          styles.container,
          {
            backgroundColor,
            borderColor,
          },
        ]}>
        <Animated.View
          style={[
            styles.thumb,
            {
              transform: [{translateX}],
            },
          ]}
        />
      </Animated.View>
    </View>
  );
};

export default Switcher;
