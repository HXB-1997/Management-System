import type { Project } from "./types";

export type DashboardPeriod = "日" | "周" | "月";
export type ProjectOperationFilter = "全部项目" | "在执行" | "已完成";

export interface DashboardTrendPoint {
  label: string;
  revenue: number;
  collection: number;
}

const trends: Record<DashboardPeriod, readonly DashboardTrendPoint[]> = {
  日: [
    { label: "8/3", revenue: 31, collection: 22 },
    { label: "8/4", revenue: 36, collection: 28 },
    { label: "8/5", revenue: 29, collection: 24 },
    { label: "8/6", revenue: 42, collection: 31 },
    { label: "8/7", revenue: 38, collection: 30 },
    { label: "8/8", revenue: 35, collection: 27 },
    { label: "8/9", revenue: 34, collection: 27 },
  ],
  周: [
    { label: "第 1 周", revenue: 48, collection: 36 },
    { label: "第 2 周", revenue: 57, collection: 41 },
    { label: "第 3 周", revenue: 63, collection: 50 },
    { label: "第 4 周", revenue: 77, collection: 62 },
  ],
  月: [
    { label: "1月", revenue: 118, collection: 82 },
    { label: "2月", revenue: 142, collection: 96 },
    { label: "3月", revenue: 151, collection: 112 },
    { label: "4月", revenue: 168, collection: 126 },
    { label: "5月", revenue: 205, collection: 158 },
    { label: "6月", revenue: 219, collection: 171 },
    { label: "7月", revenue: 232, collection: 180 },
    { label: "8月", revenue: 245, collection: 189 },
  ],
};

export function getDashboardTrend(period: DashboardPeriod) {
  return trends[period];
}

export function filterOperationalProjects(
  projects: readonly Project[],
  filter: ProjectOperationFilter,
) {
  if (filter === "全部项目") return projects;
  if (filter === "已完成") return projects.filter((project) => project.status === "已完成");
  return projects.filter((project) => project.status === "进行中" || project.status === "风险");
}

export function formatCurrentMonthRange(date: Date) {
  const month = date.getMonth() + 1;
  const lastDay = new Date(date.getFullYear(), month, 0).getDate();
  return `本月（${month}.1 - ${month}.${lastDay}）`;
}

export function greetingFor(date: Date) {
  const hour = date.getHours();
  if (hour < 6) return "夜深了";
  if (hour < 12) return "早上好";
  if (hour < 18) return "下午好";
  return "晚上好";
}
