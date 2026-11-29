export type OrderStatus =
  | "ordered"
  | "collected"
  | "charged"
  | "missed"
  | "cancelled";

export type CalendarStatus = OrderStatus | "nomenu";

export type Meal = {
  id: string;
  name: string;
  price: number;
};

export type CalendarDay = {
  date: string;
  day: number;
  meal: Meal | null;
  status: CalendarStatus;
  isWeekend: boolean;
  isToday: boolean;
};

export type CalendarCell =
  | { kind: "empty"; key: string }
  | ({ kind: "day"; key: string } & CalendarDay);

export type Order = {
  id: string;
  date: string;
  meal: string;
  status: OrderStatus;
  price: number;
};

export type Transaction = {
  id: string;
  date: string;
  description: string;
  type: "debit" | "credit";
  amount: number;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
};
