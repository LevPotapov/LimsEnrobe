import React from 'react';
import {View, Text} from 'react-native';
import {useRoute} from '@react-navigation/native';

const ActivityScreen = () => {
  const route = useRoute<any>();
  const {activityId} = route.params;

  const renderActivityComponent = () => {
    switch (activityId) {
      case 'preparation-mastic':
        return <Text>Composant Préparation mastic</Text>;
      case 'preparation-granulats':
        return <Text>Composant Préparation granulats</Text>;
      case 'blanc-process':
        return <Text>Composant Blanc process</Text>;
      case 'temoin':
        return <Text>Composant Témoin</Text>;
      case 'nettoyage-calci':
        return <Text>Composant Nettoyage calci</Text>;
      default:
        return <Text>Activité inconnue</Text>;
    }
  };

  return (
    <View style={{flex: 1, padding: 20}}>
      <Text style={{fontSize: 24, marginBottom: 20}}>
        {activityId || 'Activité'}
      </Text>
      {renderActivityComponent()}
    </View>
  );
};

export default ActivityScreen;
