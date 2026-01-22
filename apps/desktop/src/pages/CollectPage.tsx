import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { useEffect, useMemo, type FormEvent } from "react";
import { RefreshCw } from "lucide-react";
import { CollectStoreProvider, useCollectStore } from "../store/collectStore";
import { PageLayout } from "./PageLayout";


type RealtimeChartCardProps = {
  formatAxis: (v?: number) => string;
  currentPoint: CollectorUsbDataPoint | null;
  chartData: { time: string; value: number }[];
  mainValueText: string;
  isConnected: boolean;
  connectedText: string;
  onRefreshStatus: () => void;
  refreshingStatus: boolean;
};

function RealtimeChartCard({
  formatAxis,
  currentPoint,
  chartData,
  mainValueText,
  isConnected,
  connectedText,
  onRefreshStatus,
  refreshingStatus,
}: RealtimeChartCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">实时采集曲线</CardTitle>
        <Button type="button" size="sm" variant="outline">
          波形设置
        </Button>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex items-center justify-between gap-8">
          <div className="flex items-center gap-8">
            <div className="space-y-1 text-center">
              <div>X</div>
              <div className="min-w-[80px] border rounded px-3 py-1 text-sm tabular-nums">
                {formatAxis(currentPoint?.x)}
              </div>
            </div>
            <div className="space-y-1 text-center">
              <div>Y</div>
              <div className="min-w-[80px] border rounded px-3 py-1 text-sm tabular-nums">
                {formatAxis(currentPoint?.y)}
              </div>
            </div>
            <div className="space-y-1 text-center">
              <div>Z</div>
              <div className="min-w-[80px] border rounded px-3 py-1 text-sm tabular-nums">
                {formatAxis(currentPoint?.z)}
              </div>
            </div>
          </div>
          <div className="flex flex-1 items-center gap-6">
            <div className="h-10 w-px border-l" />
            <div className="text-2xl font-semibold tabular-nums">
              {mainValueText}
            </div>
            <div className="flex flex-1 items-center justify-end gap-2">
              <span>连接状态 : </span>
              <div className="min-w-[96px] px-3 py-1 text-sm flex items-center justify-end gap-2">
                <span
                  className={
                    isConnected
                      ? "inline-block size-2 rounded-full bg-green-500"
                      : "inline-block size-2 rounded-full bg-red-500"
                  }
                />
                <span>{connectedText}</span>
                {!isConnected ? (
                  <button
                    type="button"
                    onClick={onRefreshStatus}
                    disabled={refreshingStatus}
                    className="inline-flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground disabled:opacity-50"
                  >
                    <RefreshCw
                      className={refreshingStatus ? "size-3 animate-spin" : "size-3 cursor-pointer"}
                    />
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 10 }}
                label={{
                  value: "磁场时间",
                  position: "insideBottomRight",
                  offset: -4,
                  style: { fontSize: 12 },
                }}
              />
              <YAxis
                tick={{ fontSize: 10 }}
                domain={[0, 2000]}
                tickCount={11}
                label={{
                  value: "测量值",
                  angle: -90,
                  position: "insideLeft",
                  offset: 10,
                  style: { fontSize: 12 },
                }}
              />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="var(--chart-1)"
                dot={false}
                strokeWidth={2}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function CollectPageInner() {
  const deviceStatus = useCollectStore(state => state.deviceStatus);
  const setDeviceStatus = useCollectStore(state => state.setDeviceStatus);
  const refreshingStatus = useCollectStore(state => state.refreshingStatus);
  const setRefreshingStatus = useCollectStore(state => state.setRefreshingStatus);
  const collecting = useCollectStore(state => state.collecting);
  const setCollecting = useCollectStore(state => state.setCollecting);
  const chartData = useCollectStore(state => state.chartData);
  const setChartData = useCollectStore(state => state.setChartData);
  const currentPoint = useCollectStore(state => state.currentPoint);
  const setCurrentPoint = useCollectStore(state => state.setCurrentPoint);
  const paramDialogOpen = useCollectStore(state => state.paramDialogOpen);
  const setParamDialogOpen = useCollectStore(state => state.setParamDialogOpen);
  const serialPort = useCollectStore(state => state.serialPort);
  const setSerialPort = useCollectStore(state => state.setSerialPort);
  const baudRate = useCollectStore(state => state.baudRate);
  const setBaudRate = useCollectStore(state => state.setBaudRate);
  const sampleRate = useCollectStore(state => state.sampleRate);
  const setSampleRate = useCollectStore(state => state.setSampleRate);
  const gain = useCollectStore(state => state.gain);
  const setGain = useCollectStore(state => state.setGain);
  const filter = useCollectStore(state => state.filter);
  const setFilter = useCollectStore(state => state.setFilter);

  const handleRefreshStatus = async () => {
    if (!window.collector?.getStatus) {
      setDeviceStatus(null);
      return;
    }

    setRefreshingStatus(true);
    try {
      const status = await window.collector.getStatus();
      const safeStatus = status as Record<string, unknown>;
      const connected =
        typeof safeStatus.connected === "boolean" ? safeStatus.connected : undefined;
      const signalStrength =
        typeof safeStatus.signalStrength === "number"
          ? safeStatus.signalStrength
          : undefined;
      setDeviceStatus({ connected, signalStrength });
    } catch {
      setDeviceStatus(null);
    } finally {
      setRefreshingStatus(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    console.log("采集配置信息（仅本地调试展示）", payload);
    setCollecting(true);
  };

  const isConnected = deviceStatus?.connected === true;
  const connectedText = isConnected ? "已连接" : "离线";
  const signalText =
    typeof deviceStatus?.signalStrength === "number"
      ? `${deviceStatus.signalStrength}%`
      : "--";

  useEffect(() => {
    if (!collecting) return;

    if (typeof window === "undefined") return;

    if (window.collector && window.collector.onUsbData && window.collector.startUsbStream && window.collector.stopUsbStream) {
      const unsubscribe = window.collector.onUsbData(data => {
        const time = new Date(data.timestamp).toLocaleTimeString("zh-CN", {
          hour12: false,
          minute: "2-digit",
          second: "2-digit",
        });
        setCurrentPoint(data);
        setChartData(prev => {
          const next = [...prev, { time, value: data.value }];
          if (next.length > 60) {
            next.shift();
          }
          return next;
        });
      });
      window.collector.startUsbStream();

      return () => {
        window.collector?.stopUsbStream();
        unsubscribe();
      };
    }

    let x = 0;
    let y = 0;
    let z = 0;
    const timer = window.setInterval(() => {
      x += Math.random() * 2 - 1;
      y += Math.random() * 2 - 1;
      z += Math.random() * 2 - 1;
      const length = Math.sqrt(x * x + y * y + z * z);
      const value = Number(length.toFixed(3));
      const time = new Date().toLocaleTimeString("zh-CN", {
        hour12: false,
        minute: "2-digit",
        second: "2-digit",
      });
      const status = value > 2 ? "超限" : "正常";
      setCurrentPoint({
        timestamp: Date.now(),
        value,
        x: Number(x.toFixed(3)),
        y: Number(y.toFixed(3)),
        z: Number(z.toFixed(3)),
        status,
      });
      setChartData(prev => {
        const next = [...prev, { time, value }];
        if (next.length > 60) {
          next.shift();
        }
        return next;
      });
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [collecting, setChartData, setCurrentPoint]);

  const formatAxis = (v?: number) => {
    if (typeof v === "number") {
      return v.toFixed(3);
    }
    return "0.000";
  };

  const latestValue =
    currentPoint?.value ?? (chartData.length ? chartData[chartData.length - 1]?.value : 0);
  const mainValueText = latestValue.toFixed(3);

  return (
    <PageLayout
      title=""
      description=""
    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">采集信息配置</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-3">
                <div className="flex flex-col gap-2 md:flex-row md:items-center">
                  <Label htmlFor="projectName" className="md:w-24">
                    项目名称
                  </Label>
                  <div className="flex flex-1 items-center gap-3">
                    <Input
                      id="projectName"
                      name="projectName"
                      placeholder="请输入项目名称"
                      className="flex-1"
                    />
                    <Button type="submit" disabled={collecting}>
                      {collecting ? "正在检测" : "开始检测"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={!collecting}
                      onClick={() => setCollecting(false)}
                    >
                      关闭图像数据
                    </Button>
                    <Button type="button" variant="outline">
                      选取/复位
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setParamDialogOpen(true)}>
                      参数设置
                    </Button>
                  </div>
                </div>
                <div className="flex flex-col gap-2 md:flex-row md:items-center">
                  <Label htmlFor="remark" className="md:w-24">
                    备注信息
                  </Label>
                  <Input
                    id="remark"
                    name="remark"
                    placeholder="可选，补充备注说明"
                    className="flex-1"
                  />
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        <RealtimeChartCard
          formatAxis={formatAxis}
          currentPoint={currentPoint}
          chartData={chartData}
          mainValueText={mainValueText}
          isConnected={isConnected}
          connectedText={connectedText}
          onRefreshStatus={handleRefreshStatus}
          refreshingStatus={refreshingStatus}
        />
        {paramDialogOpen ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-background border rounded-xl shadow-lg w-full max-w-xl p-6">
              <div className="mb-4 text-base font-semibold">设备设置</div>
              <div className="grid grid-cols-[auto,1fr] gap-x-6 gap-y-3 mb-6">
                <div className="flex items-center justify-end text-sm">串口号</div>
                <Select value={serialPort} onValueChange={setSerialPort}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="选择串口号" />
                  </SelectTrigger>
                  <SelectContent align="start">
                    <SelectItem value="COM1">COM1</SelectItem>
                    <SelectItem value="COM3">COM3</SelectItem>
                    <SelectItem value="COM5">COM5</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex items-center justify-end text-sm">波特率</div>
                <Select value={baudRate} onValueChange={setBaudRate}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="选择波特率" />
                  </SelectTrigger>
                  <SelectContent align="start">
                    <SelectItem value="9600">9600</SelectItem>
                    <SelectItem value="57600">57600</SelectItem>
                    <SelectItem value="115200">115200</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex items-center justify-end text-sm">采集频率（次/秒）</div>
                <Input
                  value={sampleRate}
                  onChange={e => setSampleRate(e.target.value)}
                  className="w-full"
                />

                <div className="flex items-center justify-end text-sm">倍数</div>
                <Input value={gain} onChange={e => setGain(e.target.value)} className="w-full" />

                <div className="flex items-center justify-end text-sm">滤波</div>
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="选择滤波参数" />
                  </SelectTrigger>
                  <SelectContent align="start">
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="7">7</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  onClick={() => {
                    setParamDialogOpen(false);
                  }}
                >
                  保存设置
                </Button>
                <Button type="button" variant="outline" onClick={() => setParamDialogOpen(false)}>
                  关闭设置
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </PageLayout>
  );
}

export function CollectPage() {
  return (
    <CollectStoreProvider>
      <CollectPageInner />
    </CollectStoreProvider>
  );
}
