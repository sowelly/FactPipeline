import { createStore } from "zustand/vanilla";
import { createScopedStore } from "./createScopedStore";

type DeviceStatus = {
  connected?: boolean;
  signalStrength?: number;
};

type ChartPoint = {
  time: string;
  value: number;
};

type CollectState = {
  deviceStatus: DeviceStatus | null;
  refreshingStatus: boolean;
  collecting: boolean;
  chartData: ChartPoint[];
  currentPoint: CollectorUsbDataPoint | null;
  paramDialogOpen: boolean;
  serialPort: string;
  baudRate: string;
  sampleRate: string;
  gain: string;
  filter: string;
  setDeviceStatus: (status: DeviceStatus | null) => void;
  setRefreshingStatus: (value: boolean) => void;
  setCollecting: (value: boolean) => void;
  setChartData: (updater: (prev: ChartPoint[]) => ChartPoint[]) => void;
  setCurrentPoint: (point: CollectorUsbDataPoint | null) => void;
  setParamDialogOpen: (open: boolean) => void;
  setSerialPort: (value: string) => void;
  setBaudRate: (value: string) => void;
  setSampleRate: (value: string) => void;
  setGain: (value: string) => void;
  setFilter: (value: string) => void;
};

const createCollectStore = () => {
  return createStore<CollectState>()(set => ({
    deviceStatus: null,
    refreshingStatus: false,
    collecting: false,
    chartData: [],
    currentPoint: null,
    paramDialogOpen: false,
    serialPort: "COM5",
    baudRate: "115200",
    sampleRate: "100",
    gain: "33333",
    filter: "5",
    setDeviceStatus: status => set({ deviceStatus: status }),
    setRefreshingStatus: value => set({ refreshingStatus: value }),
    setCollecting: value => set({ collecting: value }),
    setChartData: updater => set(state => ({ chartData: updater(state.chartData) })),
    setCurrentPoint: point => set({ currentPoint: point }),
    setParamDialogOpen: open => set({ paramDialogOpen: open }),
    setSerialPort: value => set({ serialPort: value }),
    setBaudRate: value => set({ baudRate: value }),
    setSampleRate: value => set({ sampleRate: value }),
    setGain: value => set({ gain: value }),
    setFilter: value => set({ filter: value }),
  }));
};

const { Provider, useScopedStore } = createScopedStore<CollectState>(
  createCollectStore,
  "useCollectStore",
);

export const CollectStoreProvider = Provider;
export const useCollectStore = useScopedStore;
