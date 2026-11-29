import type { OrderStatus } from "./types";

export const STATUS_LABELS: Record<OrderStatus, string> = {
  ordered: "Ordered",
  collected: "Collected",
  charged: "Charged",
  missed: "Missed",
  cancelled: "Cancelled",
};
