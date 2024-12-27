const listeners = {};

const authEmitter = {
  on: (event, callback) => {
    if (!listeners[event]) {
      listeners[event] = [];
    }
    listeners[event].push(callback);
  },
  off: (event, callback) => {
    if (!listeners[event]) return;
    listeners[event] = listeners[event].filter(
      (listener) => listener !== callback
    );
  },
  emit: (event, data) => {
    if (!listeners[event]) return;
    listeners[event].forEach((listener) => listener(data));
  },
};

let currentUser = null;

export const setAuthState = (user) => {
  currentUser = user;
  authEmitter.emit("authStateChanged", user);
};

export const onAuthStateChangedListener = (callback) => {
  authEmitter.on("authStateChanged", callback);

  return () => authEmitter.off("authStateChanged", callback);
};

export const getCurrentUser = () => currentUser;
