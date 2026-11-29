import { STATUS_LABELS } from "@/lib/labels";
import type { OrderStatus } from "@/lib/types";

export function StatusTag({ status }: { status: OrderStatus }) {
  return <span className={`tag s-${status}`}>{STATUS_LABELS[status]}</span>;
}
