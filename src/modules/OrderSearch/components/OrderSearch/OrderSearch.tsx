import React, {useState, useEffect, useRef} from 'react';
import {View, TextInput, Text, TouchableOpacity} from 'react-native';
import {useCursor} from '@levpotapov/react-native-windows-cursor';
import {FoundOrderSamples} from '../../../../types/sample';
import styles from './OrderSearch.module.scss';
import runOrderSearch from '../../usecases/runOrderSearch';

type OrderSearchProps = {
  onFound: (result: FoundOrderSamples) => void;
};

const OrderSearch: React.FC<OrderSearchProps> = ({onFound}) => {
  const [suffix, setSuffix] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const {setPointer, setDefault} = useCursor();
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleSearch = () =>
    runOrderSearch({suffix, onFound, setError, setLoading, abortRef});

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>Recherche de commande</Text>

        <View style={styles.form}>
          <TextInput
            value={suffix}
            onChangeText={setSuffix}
            placeholder="Saisissez le code (ex: 1307)"
            style={styles.input}
            keyboardType="number-pad"
            returnKeyType="search"
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={handleSearch}
            disabled={loading}
            // @ts-ignore
            onMouseEnter={setPointer}
            // @ts-ignore
            onMouseLeave={setDefault}>
            <Text style={styles.buttonText}>
              {loading ? 'Recherche...' : 'Rechercher'}
            </Text>
          </TouchableOpacity>
        </View>

        {error && <Text style={styles.error}>{error}</Text>}
      </View>
    </View>
  );
};

export default OrderSearch;
