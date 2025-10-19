import React, {useState} from 'react';
import {View, StyleSheet, TouchableOpacity, Text} from 'react-native';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import useUserStore from './src/store/userStore';
import {LayoutHeader} from './src/modules/LayoutHeader';
import LoginScreen from './src/screens/LoginScreen/LoginScreen';
import ActivitySelectionScreen from './src/screens/ActivitySelectionScreen/ActivitySelectionScreen';
import PreviewScreen from './src/screens/PreviewScreens/PreviewScreen';
import ActivityScreen from './src/screens/ActivityScreen/ActivityScreen';

const Stack = createNativeStackNavigator();

const BackButton = () => {
  const navigation = useNavigation<any>();
  return (
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <Text style={{color: '#ffffff', fontSize: 20}}>←</Text>
    </TouchableOpacity>
  );
};

const App = (): React.JSX.Element => {
  const {isAuthenticated} = useUserStore();

  return (
    <View style={styles.appContainer}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: isAuthenticated,
            header: () => <LayoutHeader />,
            headerLeft: () => <BackButton />,
          }}>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="ActivitySelection"
            component={ActivitySelectionScreen}
            options={{headerLeft: () => null}}
          />
          <Stack.Screen name="ActivityScreen" component={ActivityScreen} />
          <Stack.Screen name="Preview" component={PreviewScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
};

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
  },
});

export default App;
