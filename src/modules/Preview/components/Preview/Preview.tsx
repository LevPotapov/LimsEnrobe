import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Alert, ScrollView} from 'react-native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import styles from './Preview.module.scss';
import usePreviewStore from '../../../../store/previewStore';
import SampleCard from '../../ui/SampleCard/SampleCard';
import savePreview from '../../usecases/savePreview';
import {useNavigation} from '@react-navigation/native';

const Preview: React.FC = () => {
  const cursor = useCursor();
  const setPointer = cursor?.setPointer || (() => {});
  const setDefault = cursor?.setDefault || (() => {});

  const navigation = useNavigation<any>();
  const samples = usePreviewStore(s => s.samples);
  const [isSaving, setIsSaving] = useState(false);

  const isEmpty = !samples || samples.length === 0;

  const handleSave = async () => {
    if (isEmpty) {
      Alert.alert('Information', 'Aucune modification à enregistrer.');
      return;
    }

    setIsSaving(true);
    try {
      await savePreview(samples);
      Alert.alert('Succès', 'Les modifications ont été appliquées.');
      usePreviewStore.getState().clear();
      navigation.reset({index: 0, routes: [{name: 'ActivitySelection'}]});
    } catch (err) {
      console.error('Save error:', err);
      let msg = 'Erreur inconnue';
      if (err instanceof Error) {
        msg = err.message;
      } else if (typeof err === 'string') {
        msg = err;
      } else if (err && typeof err === 'object') {
        msg = JSON.stringify(err);
      }
      Alert.alert('Erreur', "Échec de l'enregistrement: " + msg);
    } finally {
      setIsSaving(false);
    }
  };

  if (isEmpty) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          Vous n'avez encore apporté aucune modification.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.grid} style={{flex: 1}}>
        {samples.map((sample, index) => (
          <SampleCard
            key={`${sample.filePath}-${sample.sheet}-${index}`}
            sample={sample}
          />
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.85}
          disabled={isSaving}
          // @ts-ignore
          onMouseEnter={setPointer}
          // @ts-ignore
          onMouseLeave={setDefault}>
          <Text style={styles.saveButtonText}>Sauvegarder</Text>
        </TouchableOpacity>
      </View>

      {isSaving && (
        <View style={styles.overlay}>
          <View style={styles.loadingMessageContainer}>
            <Text style={styles.loadingMessage}>
              Veuillez patienter, enregistrement en cours...
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default Preview;
