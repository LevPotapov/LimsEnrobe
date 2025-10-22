import React from 'react';
import {View, Text} from 'react-native';
import {FoundOrderSamples} from '../../../../types/sample';
import styles from './Sample.module.scss';

type SampleProps = {
  result: FoundOrderSamples;
};

const Sample = ({result}: SampleProps) => {
  const current = result.samples[result.selectedIndex];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Échantillon</Text>
      <Text style={styles.meta}>Fichier: {result.fileName}</Text>
      <Text style={styles.meta}>
        Feuille: {current.sheetName} (N° {current.suffix})
      </Text>
      <Text style={styles.content}>Données du premier échantillon.</Text>
    </View>
  );
};

export default Sample;
