import type {Dispatch, SetStateAction} from 'react';
import {searchOrderBySuffix, buildOrderData} from '../services/orderService';
import useOrderStore from '../../../store/orderStore';

type Params = {
  suffix: string;
  setError: Dispatch<SetStateAction<string | null>>;
  setLoading: Dispatch<SetStateAction<boolean>>;
  abortRef: {current: AbortController | null};
};

const runOrderSearch = async ({
  suffix,
  setError,
  setLoading,
  abortRef,
}: Params): Promise<void> => {
  abortRef.current?.abort();
  abortRef.current = new AbortController();
  const signal = abortRef.current.signal;

  const code = suffix.trim();
  if (!code) {
    setError(
      'Veuillez saisir le code de la commande (chiffres après le tiret)',
    );
    return;
  }

  setError(null);
  setLoading(true);

  try {
    const match = await searchOrderBySuffix(code, signal);
    if (signal.aborted) return;
    if (!match) {
      setError('Commande introuvable');
      return;
    }

    const order = await buildOrderData(match.filePath, match.fileName);
    if (signal.aborted) return;

    useOrderStore.getState().setOrder(order);
  } catch (err: unknown) {
    if ((err as any)?.name === 'AbortError' || signal.aborted) {
      return;
    }
    const errorMessage = err instanceof Error ? err.message : String(err);
    setError('Erreur inattendue: ' + errorMessage);
  } finally {
    setLoading(false);
    if (abortRef.current?.signal === signal) {
      abortRef.current = null;
    }
  }
};

export default runOrderSearch;
