'use client';
import { useState, useEffect } from 'react';
import {
  onSnapshot,
  getDocs,
  type DocumentData,
  type Query,
  type Unsubscribe,
  type CollectionReference,
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

interface UseCollectionOptions {
  listen?: boolean;
}

export function useCollection<T extends DocumentData>(
  q: Query<T> | CollectionReference<T> | null,
  options: UseCollectionOptions = { listen: true }
) {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!q) {
      setData(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    let unsubscribe: Unsubscribe | undefined;

    const path = 'path' in q ? q.path : 'Unknown collection path';

    if (options.listen) {
      unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const docs = snapshot.docs.map((d) => ({ ...d.data(), id: d.id }));
          setData(docs);
          setLoading(false);
        },
        async (error) => {
          const permissionError = new FirestorePermissionError({
            path,
            operation: 'list',
          });
          errorEmitter.emit('permission-error', permissionError);
          setLoading(false);
        }
      );
    } else {
      getDocs(q)
        .then((snapshot) => {
          const docs = snapshot.docs.map((d) => ({ ...d.data(), id: d.id }));
          setData(docs);
          setLoading(false);
        })
        .catch(async (error) => {
          const permissionError = new FirestorePermissionError({
            path,
            operation: 'list',
          });
          errorEmitter.emit('permission-error', permissionError);
          setLoading(false);
        });
    }

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, options.listen]);

  return { data, loading };
}
