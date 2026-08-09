import { describe, expect, it } from "vitest";

import { projects } from "./demo-data";
import {
  filterOperationalProjects,
  formatCurrentMonthRange,
  getDashboardTrend,
  greetingFor,
} from "./dashboard-metrics";

describe("dashboard metrics", () => {
  it("returns a distinct trend for every selected period", () => {
    expect(getDashboardTrend("日")).toHaveLength(7);
    expect(getDashboardTrend("周")).toHaveLength(4);
    expect(getDashboardTrend("月").at(-1)?.label).toBe("8月");
  });

  it("filters active and completed operational projects", () => {
    expect(filterOperationalProjects(projects, "在执行").map((item) => item.status))
      .toEqual(["进行中", "进行中", "风险", "进行中"]);
    expect(filterOperationalProjects(projects, "已完成")).toHaveLength(1);
  });

  it("formats calendar labels without a hard-coded month length", () => {
    expect(formatCurrentMonthRange(new Date(2026, 1, 10))).toBe("本月（2.1 - 2.28）");
    expect(formatCurrentMonthRange(new Date(2028, 1, 10))).toBe("本月（2.1 - 2.29）");
  });

  it("chooses a greeting from the current hour", () => {
    expect(greetingFor(new Date(2026, 7, 9, 9))).toBe("早上好");
    expect(greetingFor(new Date(2026, 7, 9, 20))).toBe("晚上好");
  });
});
