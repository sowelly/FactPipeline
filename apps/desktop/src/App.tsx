import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import "./index.css";

import logo from "./logo.svg";
import { HomePage, CollectPage, HistoryPage, SettingsPage } from "./pages";

type RouteKey = "home" | "collect" | "history" | "settings";

type MenuItem = { key: RouteKey; label: string; path: string };

const menuItems: MenuItem[] = [
  { key: "home", label: "首页", path: "/" },
  { key: "collect", label: "采集", path: "/collect" },
  { key: "history", label: "历史数据汇总", path: "/history" },
  { key: "settings", label: "设置", path: "/settings" },
];

export function App() {
  const location = useLocation();
  const activePath = location.pathname || "/";

  return (
    <div className="w-full h-full p-4 text-center relative z-10">
      <div className="mx-auto my-auto h-[90vh] w-[90vw] max-w-8xl">
        <Card className="h-full flex flex-col text-left">
          <CardHeader className="flex flex-row items-center justify-between border-b pb-3">
            <div className="flex items-center gap-3">
              <img src={logo} alt="FactPipeline Logo" className="h-8 w-8" />
              <CardTitle className="text-xl font-semibold">FactPipeline</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 overflow-hidden px-0 pb-0 pt-0">
            <aside className="w-44 border-r px-4 py-4 flex flex-col gap-2">
              {menuItems.map(item => (
                <Button
                  key={item.key}
                  size="sm"
                  variant={activePath === item.path ? "default" : "ghost"}
                  className="justify-start"
                  asChild
                >
                  <Link to={item.path}>{item.label}</Link>
                </Button>
              ))}
            </aside>
            <main className="flex-1 overflow-auto px-6 py-4">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/collect" element={<CollectPage />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </CardContent>
          <CardFooter className="border-t px-6 py-2 text-xs text-muted-foreground">
            提示信息 / 历史数据 / 采集状态
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export default App;
