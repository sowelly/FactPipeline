import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "./PageLayout";

const steps = [
  {
    title: "插入 USB 设备",
    description: "将采集设备接入电脑，确保系统可以正常识别。",
  },
  {
    title: "识别与准备",
    description: "等待设备就绪，确认驱动安装完成，准备开始采集。",
  },
  {
    title: "快速开始",
    description: "切换到“采集”页面发起采集任务，并在“历史数据汇总”中查看结果。",
  },
];

export function HomePage() {
  return (
    <PageLayout title="首页" description="按照简单三步完成设备连接并快速开始采集。">
      <div className="space-y-6">
        <p className="text-sm text-muted-foreground">
          插入采集设备后，完成识别与准备，即可在 FactPipeline 中快速开始采集和查看历史数据。
        </p>
        <div className="flex flex-col gap-4 md:flex-row md:items-stretch">
          {steps.map((step, index) => (
            <div key={step.title} className="flex items-stretch gap-3 md:flex-1">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                  {index + 1}
                </div>
              </div>
              <Card className="flex-1">
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-base">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          提示：首次插入设备后，如果长时间未识别，请检查数据线、USB 端口或驱动安装情况。
        </p>
      </div>
    </PageLayout>
  );
}
