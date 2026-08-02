type Listener = (data: string) => void;

const listeners = new Set<Listener>();

export function subscribe(listener: Listener) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function broadcast(data: unknown) {
  const message = `data: ${JSON.stringify(data)}\n\n`;

  for (const listener of listeners) {
    listener(message);
  }
}