type CollectorStatus = {
  ok: boolean;
  message: string;
};

interface Window {
  collector?: {
    getStatus(): Promise<CollectorStatus>;
  };
}

