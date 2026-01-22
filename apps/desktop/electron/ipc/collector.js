import { ipcMain } from "electron";

const streams = new Map();

ipcMain.handle("collector:getStatus", async () => {
  return {
    ok: true,
    message: "collector from main process",
    connected: true,
    signalStrength: 80,
  };
});

ipcMain.on("collector:startUsbStream", event => {
  const senderId = event.sender.id;
  const existing = streams.get(senderId);
  if (existing) {
    clearInterval(existing);
  }

  let x = 0;
  let y = 0;
  let z = 0;

  const timer = setInterval(() => {
    x += Math.random() * 2 - 1;
    y += Math.random() * 2 - 1;
    z += Math.random() * 2 - 1;

    const length = Math.sqrt(x * x + y * y + z * z);
    const value = Number(length.toFixed(3));
    const status = value > 2 ? "超限" : "正常";

    const data = {
      timestamp: Date.now(),
      value,
      x: Number(x.toFixed(3)),
      y: Number(y.toFixed(3)),
      z: Number(z.toFixed(3)),
      status,
    };

    event.sender.send("collector:usbData", data);
  }, 1000);

  streams.set(senderId, timer);
});

ipcMain.on("collector:stopUsbStream", event => {
  const senderId = event.sender.id;
  const timer = streams.get(senderId);
  if (timer) {
    clearInterval(timer);
    streams.delete(senderId);
  }
});
