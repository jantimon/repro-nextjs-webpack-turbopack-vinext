import { useCallback, useEffect, useState } from "react";

const changeEvent = "local-storage-change";

/**
 * State that is saved in localStorage under `key` and shared by every
 * component that uses the same key. The first render uses `initialValue` so
 * server and client HTML match; the saved value is read after mount.
 */
export function useLocalStorage<Value>(key: string, initialValue: Value) {
  const [value, setValue] = useState<Value>(initialValue);

  useEffect(() => {
    const read = () => {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) {
        setValue(JSON.parse(saved) as Value);
      }
    };
    const onChange = (event: Event) => {
      if ((event as CustomEvent<string>).detail === key) {
        read();
      }
    };
    read();
    window.addEventListener(changeEvent, onChange);
    return () => window.removeEventListener(changeEvent, onChange);
  }, [key]);

  const update = useCallback(
    (next: Value) => {
      setValue(next);
      window.localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(changeEvent, { detail: key }));
    },
    [key],
  );

  return [value, update] as const;
}
