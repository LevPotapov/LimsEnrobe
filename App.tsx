import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  ScrollView,
} from 'react-native';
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
  const [debugLogs, setDebugLogs] = useState<string[]>([]);

  const addLog = (msg: string) => {
    const logStr = typeof msg === 'string' ? msg : JSON.stringify(msg);
    setDebugLogs(prev =>
      [...prev, new Date().toISOString() + ': ' + logStr].slice(-20),
    );
  };

  // Rendre addLog global pour usage dans tout l'app
  (global as any).addLog = addLog;

  useEffect(() => {
    addLog('App started');
  }, []);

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
      <ScrollView
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 150,
          backgroundColor: '#f0f0f0',
        }}>
        {debugLogs.map((log, index) => (
          <Text key={index} style={{fontSize: 12}}>
            {log}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
  },
});

export default App;
