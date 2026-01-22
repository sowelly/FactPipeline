type CollectorStatus = {
  ok?: boolean;
  message?: string;
  connected?: boolean;
  signalStrength?: number;
};

type CollectorUsbDataPoint = {
  timestamp: number;
  value: number;
  x: number;
  y: number;
  z: number;
  status: string;
};

interface Window {
  collector?: {
    getStatus(): Promise<CollectorStatus>;
    startUsbStream(): void;
    stopUsbStream(): void;
    onUsbData(callback: (data: CollectorUsbDataPoint) => void): () => void;
  };
}
