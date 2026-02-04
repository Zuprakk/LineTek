import type { FirestorePermissionError } from './errors';

type Events = {
  'permission-error': (error: FirestorePermissionError) => void;
};

type Listener<T> = (arg: T) => void;

class ErrorEventEmitter {
  private listeners: { [K in keyof Events]?: Listener<Parameters<Events[K]>[0]>[] } = {};

  emit<E extends keyof Events>(event: E, ...args: Parameters<Events[E]>) {
    this.listeners[event]?.forEach(listener => listener(args[0]));
  }

  on<E extends keyof Events>(event: E, listener: Events[E]) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event]?.push(listener);
  }

  off<E extends keyof Events>(event: E, listener: Events[E]) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event]?.filter(l => l !== listener);
    }
  }
}

export const errorEmitter = new ErrorEventEmitter();
