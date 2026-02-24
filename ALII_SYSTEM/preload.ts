import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronAPI", {
    pingBackend: (msg: string) => ipcRenderer.invoke("ping-backend", msg),
});
