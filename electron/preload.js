// Preload can expose secure IPC to renderer if you later want native features
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('jarvisNative', {
  // Example: call native method 'open-app' (not implemented by default)
  invoke: (channel, ...args) => ipcRenderer.invoke(channel, ...args)
});
