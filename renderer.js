const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  listarDepartamentos: () => ipcRenderer.invoke("listar-departamentos"),
  listarTickets: (departmentId) =>
    ipcRenderer.invoke("listar-tickets", departmentId),
});
