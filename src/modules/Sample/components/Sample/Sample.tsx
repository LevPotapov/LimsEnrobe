import React, {useState} from 'react';
import {View, Text} from 'react-native';
import {useRoute} from '@react-navigation/native';
import styles from './Sample.module.scss';
import useOrderStore from '../../../../store/orderStore';
import SampleNextButton from '../../ui/SampleNextButton/SampleNextButton';
import MasticActivity from '../MasticActivity/MasticActivity';
import GranulateActivity from '../GranulateActivity/GranulateActivity';
import CalcinationActivity from '../CalcinationActivity/CalcinationActivity';
import CleaningActivity from '../CleaningActivity/CleaningActivity';

const Sample = () => {
  const route = useRoute<any>();
  const activityId = route?.params?.activityId;

  const {currentOrder, selectedSample, setSelectedSample, clear} =
    useOrderStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  if (!currentOrder) return null;

  const sample = currentOrder.samples[selectedSample];
  const pageNumber = (() => {
    const suffixMatch = sample.sheet.match(/-(\d+)$/);
    return suffixMatch ? suffixMatch[1] : sample.sheet;
  })();

  const handleNext = () => {
    const lastIndex = currentOrder.samples.length - 1;
    if (selectedSample >= lastIndex) {
      clear();
    } else {
      setSelectedSample(selectedSample + 1);
    }
  };

  const renderActivity = () => {
    switch (activityId) {
      case 'preparation-mastic':
        return (
          <MasticActivity
            key={selectedSample}
            dropdownOpen={dropdownOpen}
            setDropdownOpen={setDropdownOpen}
          />
        );
      case 'preparation-granulats':
        return (
          <GranulateActivity
            key={selectedSample}
            dropdownOpen={dropdownOpen}
            setDropdownOpen={setDropdownOpen}
          />
        );
      case 'calcination':
        return <CalcinationActivity />;
      case 'nettoyage-calci':
        return <CleaningActivity />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.wrapper}>
      <View
        style={styles.card}
        onStartShouldSetResponder={() => {
          if (dropdownOpen) {
            setDropdownOpen(false);
            return true;
          }
          return false;
        }}>
        <View style={styles.headerRow}>
          <View style={styles.headerTitles}>
            <Text style={styles.title}>Echantillon {pageNumber}</Text>
            <Text style={styles.subtitle}>
              Commande {currentOrder.orderNumber}
            </Text>
          </View>
          <SampleNextButton onPress={handleNext} />
        </View>

        {renderActivity()}
      </View>
    </View>
  );
};

export default Sample;
