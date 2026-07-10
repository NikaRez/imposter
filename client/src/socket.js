import { io } from "socket.io-client";

// In dev the React app runs on :5173 and the server on :3001.
// In production the server serves the built app, so use the same origin.
const URL = import.meta.env.DEV ? "http://localhost:3001" : undefined;

export const socket = io(URL, { autoConnect: true });

// Promise wrapper around socket.emit with an acknowledgement callback.
export function emit(event, payload) {
  return new Promise((resolve) => {
    socket.emit(event, payload, (res) => resolve(res || {}));
  });
}
