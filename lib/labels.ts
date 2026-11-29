import type { OrderStatus } from "./types";

export const STATUS_LABELS: Record<OrderStatus, string> = {
  nomenu: "No menu",
  ordered: "Ordered",
  collected: "Collected",
  missed: "Missed",
  cancelled: "Cancelled",
  charged: "Charged",
};
