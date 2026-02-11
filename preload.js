const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  selectFile: () => ipcRenderer.invoke('select-file'),
  parseFile: (filePath) => ipcRenderer.invoke('parse-file', filePath)
});
