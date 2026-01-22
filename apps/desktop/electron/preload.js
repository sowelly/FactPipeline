import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("collector", {
  async getStatus() {
    return ipcRenderer.invoke("collector:getStatus");
  },
});

