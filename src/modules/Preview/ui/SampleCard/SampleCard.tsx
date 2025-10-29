import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import styles from './SampleCard.module.scss';
import type {SampleData} from '../../../../types/sample';
import usePreviewStore from '../../../../store/previewStore';

type Props = {
  sample: SampleData;
};

const Checkbox = ({checked}: {checked: boolean}) => {
  return (
    <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
      {checked && <Text style={styles.checkboxMark}>✓</Text>}
    </View>
  );
};

const SampleCard: React.FC<Props> = ({sample}) => {
  const {setPointer, setDefault} = useCursor();

  const title = sample.sheet; // ITxxx-yy (full page identifier)
  const order = sample.orderNumber;

  const masticDone =
    !!sample.masticPreparation?.date ||
    !!sample.masticPreparation?.operator ||
    !!sample.masticPreparation?.archiveBox ||
    !!sample.masticPreparation?.petriDish ||
    !!sample.masticPreparation?.positions;

  const calcinationDone =
    !!sample.calcination?.date || !!sample.calcination?.operator;

  const cleaningDone =
    !!sample.postCalcinationCleaning?.date ||
    !!sample.postCalcinationCleaning?.operator;

  const granulateDone =
    !!sample.granulatePreparation?.test1?.petriDish ||
    !!sample.granulatePreparation?.test1?.positions ||
    !!sample.granulatePreparation?.date ||
    !!sample.granulatePreparation?.operator;

  const handleRemove = () => {
    usePreviewStore.getState().remove(sample.filePath, sample.sheet);
  };

  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.removeBtn}
        onPress={handleRemove}
        activeOpacity={0.8}
        hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
        // @ts-ignore
        onMouseEnter={setPointer}
        // @ts-ignore
        onMouseLeave={setDefault}>
        <Text style={styles.removeText}>×</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>Commande {order}</Text>

      <View style={styles.row}>
        <Checkbox checked={masticDone} />
        <Text style={styles.rowText}>Préparation du mastic</Text>
      </View>
      <View style={styles.row}>
        <Checkbox checked={calcinationDone} />
        <Text style={styles.rowText}>Mise en calcination</Text>
      </View>
      <View style={styles.row}>
        <Checkbox checked={cleaningDone} />
        <Text style={styles.rowText}>Nettoyage après calcination</Text>
      </View>
      <View style={styles.row}>
        <Checkbox checked={granulateDone} />
        <Text style={styles.rowText}>Préparation des granulats</Text>
      </View>
    </View>
  );
};

export default SampleCard;
