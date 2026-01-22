import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageLayout } from "./PageLayout";

type HistoryRow = {
  id: number;
  source: string;
  records: number;
  updatedAt: string;
};

const historyData: HistoryRow[] = [
  { id: 1, source: "采集任务 A", records: 12, updatedAt: "2026-01-22 10:00" },
  { id: 2, source: "采集任务 B", records: 8, updatedAt: "2026-01-22 10:30" },
  { id: 3, source: "采集任务 C", records: 21, updatedAt: "2026-01-22 11:00" },
];

export function HistoryPage() {
  return (
    <PageLayout title="历史数据汇总" description="查看采集任务的历史汇总数据。">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>数据源</TableHead>
            <TableHead>记录数</TableHead>
            <TableHead>最后更新时间</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {historyData.map(row => (
            <TableRow key={row.id}>
              <TableCell>{row.source}</TableCell>
              <TableCell>{row.records}</TableCell>
              <TableCell>{row.updatedAt}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableCaption>历史数据汇总示例，后续可以替换为真实数据。</TableCaption>
      </Table>
    </PageLayout>
  );
}
