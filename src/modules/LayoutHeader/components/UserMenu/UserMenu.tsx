import React, {useRef, useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, Animated, Easing} from 'react-native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import styles from './UserMenu.module.scss';

type UserMenuProps = {
  initials: string;
  onLogout: () => Promise<void> | void;
  onMenuStateChange?: (isOpen: boolean, closeFn?: () => void) => void;
};

const UserMenu = ({initials, onLogout, onMenuStateChange}: UserMenuProps) => {
  const [open, setOpen] = useState(false);
  const [itemHover, setItemHover] = useState(false);
  const heightAnim = useRef(new Animated.Value(0)).current;
  const {setPointer, setDefault} = useCursor();

  const menuExpandedHeight = 56;

  const closeMenu = () => {
    setOpen(false);
    Animated.timing(heightAnim, {
      toValue: 0,
      duration: 160,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: false,
    }).start();
  };

  const toggle = () => {
    const newState = !open;
    const to = newState ? menuExpandedHeight : 0;
    setOpen(newState);
    Animated.timing(heightAnim, {
      toValue: to,
      duration: 160,
      easing: newState ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
      useNativeDriver: false,
    }).start();
  };

  const handleLogout = async () => {
    heightAnim.stopAnimation();
    heightAnim.setValue(0);
    setOpen(false);
    await onLogout();
  };

  useEffect(() => {
    onMenuStateChange?.(open, closeMenu);
  }, [open, onMenuStateChange]);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={toggle}
        // @ts-ignore
        onMouseEnter={setPointer}
        // @ts-ignore
        onMouseLeave={setDefault}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
      </TouchableOpacity>

      <Animated.View
        style={[styles.menu, {height: heightAnim, overflow: 'hidden'}]}
        // @ts-ignore
        onMouseEnter={setPointer}
        // @ts-ignore
        onMouseLeave={setDefault}>
        <TouchableOpacity
          style={[styles.menuItem, itemHover && styles.menuItemHover]}
          onPress={handleLogout}
          // @ts-ignore
          onMouseEnter={() => {
            setPointer();
            setItemHover(true);
          }}
          // @ts-ignore
          onMouseLeave={() => {
            setDefault();
            setItemHover(false);
          }}>
          <Text style={styles.menuItemText}>Se déconnecter</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default UserMenu;
