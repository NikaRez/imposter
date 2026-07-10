import { useEffect } from "react";

export default function Toast({ message, variant = "error", onClear }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClear, 3500);
    return () => clearTimeout(t);
  }, [message, onClear]);

  if (!message) return null;
  return (
    <div className={"toast " + variant} onClick={onClear}>
      {message}
    </div>
  );
}
