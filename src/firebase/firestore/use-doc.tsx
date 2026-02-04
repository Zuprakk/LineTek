'use client';
import { useState, useEffect } from 'react';
import {
  onSnapshot,
  type DocumentReference,
  type DocumentData,
  type Unsubscribe,
  getDoc,
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

interface UseDocOptions {
  listen?: boolean;
}

export function useDoc<T extends DocumentData>(
  ref: DocumentReference<T> | null,
  options: UseDocOptions = { listen: true }
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ref) {
      setData(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    let unsubscribe: Unsubscribe | undefined;

    if (options.listen) {
      unsubscribe = onSnapshot(
        ref,
        (doc) => {
          if (doc.exists()) {
            setData({ ...doc.data(), id: doc.id });
          } else {
            setData(null);
          }
          setLoading(false);
        },
        async (error) => {
          const permissionError = new FirestorePermissionError({
            path: ref.path,
            operation: 'get',
          });
          errorEmitter.emit('permission-error', permissionError);
          setLoading(false);
        }
      );
    } else {
      getDoc(ref)
        .then((doc) => {
          if (doc.exists()) {
            setData({ ...doc.data(), id: doc.id });
          } else {
            setData(null);
          }
          setLoading(false);
        })
        .catch(async (error) => {
          const permissionError = new FirestorePermissionError({
            path: ref.path,
            operation: 'get',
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
  }, [ref, options.listen]);

  return { data, loading };
}
