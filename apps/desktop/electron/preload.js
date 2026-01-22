import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("collector", {
  async getStatus() {
    return ipcRenderer.invoke("collector:getStatus");
  },
  startUsbStream() {
    ipcRenderer.send("collector:startUsbStream");
  },
  stopUsbStream() {
    ipcRenderer.send("collector:stopUsbStream");
  },
  onUsbData(callback) {
    const listener = (_event, data) => {
      callback(data);
    };
    ipcRenderer.on("collector:usbData", listener);
    return () => {
      ipcRenderer.removeListener("collector:usbData", listener);
    };
  },
});

