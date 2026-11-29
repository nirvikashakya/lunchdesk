export type OrderStatus =
  | "ordered"
  | "collected"
  | "charged"
  | "missed"
  | "cancelled";

export type CalendarStatus = OrderStatus | "nomenu";
export type CollectionStatus = "collected" | "pending";
export type EmployeeStatus = "active" | "inactive";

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

export type AdminOrder = Order & {
  employeeId: string;
  employeeName: string;
  collectionStatus: CollectionStatus;
};

export type AdminEmployee = {
  id: string;
  name: string;
  email: string;
  department: string;
  balance: number;
  status: EmployeeStatus;
};

export type MenuItem = {
  id: string;
  date: string;
  meal: string;
  price: number;
};

export type PrepareItem = {
  meal: string;
  quantity: number;
  price: number;
};

export type DailyReport = {
  date: string;
  meals: number;
  revenue: number;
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
