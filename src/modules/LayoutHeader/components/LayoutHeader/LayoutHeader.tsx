import React, {useState, useRef} from 'react';
import {View, TouchableOpacity, Text, Pressable} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import useUserStore from '../../../../store/userStore';
import useAuth from '../../../../hooks/useAuth';
import getInitials from '../../helpers/getInitials';
import UserMenu from '../UserMenu/UserMenu';
import styles from './LayoutHeader.module.scss';
import BackButton from '../../ui/BackButton/BackButton';

const LayoutHeader = () => {
  const navigation = useNavigation<any>();
  const {user} = useUserStore();
  const {logout} = useAuth();
  const {setPointer, setDefault} = useCursor();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenuRef = useRef<(() => void) | null>(null);

  const initials = getInitials(user?.name);
  const canGoBack = navigation.canGoBack();
  const navigationState = navigation.getState();
  const currentRoute = navigationState?.routes?.[navigationState?.index]?.name;
  const showBackButton = canGoBack && currentRoute !== 'ActivitySelection';

  const handleLogout = async () => {
    await logout();
    navigation.reset({index: 0, routes: [{name: 'Login'}]});
  };

  const handleMenuStateChange = (isOpen: boolean, closeFn?: () => void) => {
    setMenuOpen(isOpen);
    if (closeFn) {
      closeMenuRef.current = closeFn;
    }
  };

  const handleOverlayPress = () => {
    if (closeMenuRef.current) {
      closeMenuRef.current();
    }
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <View style={styles.left}>{showBackButton && <BackButton />}</View>

        <View style={styles.right}>
          <UserMenu
            initials={initials}
            onLogout={handleLogout}
            onMenuStateChange={handleMenuStateChange}
          />
        </View>
      </View>

      {menuOpen && (
        <Pressable style={styles.overlay} onPress={handleOverlayPress} />
      )}
    </View>
  );
};

export default LayoutHeader;
