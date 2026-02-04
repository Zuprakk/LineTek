import { useMemo } from 'react';
import type { Query, DocumentReference } from 'firebase/firestore';

export function useMemoFirebase<T extends Query | DocumentReference | null>(
  factory: () => T,
  deps: React.DependencyList | undefined
) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, deps || []);
}
