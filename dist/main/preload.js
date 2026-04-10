"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld('electronAPI', {
    anthropic: {
        chat: (p) => electron_1.ipcRenderer.invoke('anthropic:chat', p),
    },
    openai: {
        chat: (p) => electron_1.ipcRenderer.invoke('openai:chat', p),
    },
    store: {
        get: () => electron_1.ipcRenderer.invoke('store:get'),
        set: (data) => electron_1.ipcRenderer.invoke('store:set', data),
    },
    shell: {
        openExternal: (url) => electron_1.ipcRenderer.invoke('shell:openExternal', url),
    },
    db: {
        logChecklist: (p) => electron_1.ipcRenderer.invoke('db:logChecklist', p),
        logStatus: (p) => electron_1.ipcRenderer.invoke('db:logStatus', p),
        logGridVisit: (p) => electron_1.ipcRenderer.invoke('db:logGridVisit', p),
        getStats: (days) => electron_1.ipcRenderer.invoke('db:getStats', { days }),
        getDailyTimeline: (days) => electron_1.ipcRenderer.invoke('db:getDailyTimeline', { days }),
    },
    weather: {
        getLocation: () => electron_1.ipcRenderer.invoke('weather:getLocation'),
        getForecast: (params) => electron_1.ipcRenderer.invoke('weather:getForecast', params),
        geocode: (params) => electron_1.ipcRenderer.invoke('weather:geocode', params),
    },
});
