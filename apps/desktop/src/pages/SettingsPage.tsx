import { Button } from "@/components/ui/button";
import { PageLayout } from "./PageLayout";
import { useGlobalStore } from "../store/globalStore";

export function SettingsPage() {
  const theme = useGlobalStore(state => state.theme);
  const toggleTheme = useGlobalStore(state => state.toggleTheme);

  return (
    <PageLayout title="设置" description="配置应用外观等偏好。">
      <div className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-sm font-medium">主题</h3>
          <p className="text-xs text-muted-foreground">在浅色和深色主题之间切换。</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">当前主题：{theme}</span>
          <Button size="sm" variant="outline" onClick={toggleTheme}>
            切换主题
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}

