import { useState } from "react";

// Renders the room code. In streamer mode the characters are masked so they
// can't be read on stream, but clicking still copies the real code.
export default function RoomCode({ code, streamer, big }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  const masked = "•".repeat(code.length);

  return (
    <span
      className={
        "code" +
        (big ? " big" : "") +
        (streamer ? " masked" : "") +
        (copied ? " copied" : "")
      }
      onClick={copy}
      role="button"
      title={streamer ? "Hidden for streaming — click to copy" : "Click to copy"}
    >
      {copied ? "copied!" : streamer ? masked : code}
    </span>
  );
}
