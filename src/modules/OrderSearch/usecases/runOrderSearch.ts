import type {Dispatch, SetStateAction} from 'react';
import type {FoundOrderSamples} from '../../../types/sample';
import {
  searchOrderBySuffix,
  extractSampleSheets,
} from '../services/orderService';

type Params = {
  suffix: string;
  onFound: (result: FoundOrderSamples) => void;
  setError: Dispatch<SetStateAction<string | null>>;
  setLoading: Dispatch<SetStateAction<boolean>>;
  abortRef: {current: AbortController | null};
};

const runOrderSearch = async ({
  suffix,
  onFound,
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

    const samples = await extractSampleSheets(match.filePath);
    if (signal.aborted) return;
    if (!samples || samples.length === 0) {
      setError("Impossible d'ouvrir le fichier");
      return;
    }

    onFound({
      filePath: match.filePath,
      fileName: match.fileName,
      samples,
      selectedIndex: 0,
    });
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
