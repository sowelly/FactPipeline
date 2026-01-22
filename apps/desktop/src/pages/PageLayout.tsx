import { Link, useLocation } from "react-router-dom";

type PageLayoutProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

type BreadcrumbItem = {
  label: string;
  path?: string;
};

const breadcrumbMap: Record<string, BreadcrumbItem[]> = {
  "/": [{ label: "首页" }],
  "/collect": [
    { label: "首页", path: "/" },
    { label: "采集" },
  ],
  "/history": [
    { label: "首页", path: "/" },
    { label: "历史数据汇总" },
  ],
  "/settings": [
    { label: "首页", path: "/" },
    { label: "设置" },
  ],
};

export function PageLayout({ title, description, children }: PageLayoutProps) {
  const location = useLocation();
  const items = breadcrumbMap[location.pathname] ?? [{ label: "首页", path: "/" }];

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold">{title}</h2>
          {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
        </div>
        <nav className="text-xs text-muted-foreground flex items-center gap-1">
          {items.map((item, index) => (
            <span key={item.label} className="flex items-center gap-1">
              {item.path ? (
                <Link to={item.path} className="hover:text-foreground">
                  {item.label}
                </Link>
              ) : (
                <span>{item.label}</span>
              )}
              {index < items.length - 1 ? <span>/</span> : null}
            </span>
          ))}
        </nav>
      </div>
      <div>{children}</div>
    </div>
  );
}
