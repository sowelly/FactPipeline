import { ipcMain } from "electron";

ipcMain.handle("collector:getStatus", async () => {
  return {
    ok: true,
    message: "collector from main process",
  };
});

