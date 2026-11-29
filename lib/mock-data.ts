import type { Meal, Notification, Order, Transaction } from "./types";

/** The mock app is anchored to the same month as the original prototype. */
export const APP_TODAY = new Date(2026, 10, 28);

export const employee = {
  initials: "RS",
  name: "Raman Shrestha",
  role: "Employee account",
};

export const meals: Meal[] = [
  { id: "dal-bhat", name: "Dal bhat set", price: 180 },
  { id: "veg-momo", name: "Veg momo", price: 150 },
  { id: "chicken-curry", name: "Chicken curry", price: 220 },
  { id: "veg-thali", name: "Veg thali", price: 170 },
  { id: "khichdi", name: "Khichdi set", price: 160 },
];

export const qrMeal = "Dal bhat set";

export const dashboardStats = [
  { label: "Available balance", value: "Rs. 740", note: "Includes reserved meals" },
  { label: "Next cutoff", value: "10:00 AM", note: "Order or cancel before this time" },
  { label: "Meals this month", value: "12", note: "November 2026" },
];

export const balanceStats = [
  { label: "Current balance", value: "Rs. 760", note: "Includes Rs. 240 reserved for meals" },
  { label: "Total deposited", value: "Rs. 1,000", note: "Deposits received into your account" },
  { label: "Reserved amount", value: "Rs. 240", note: "Set aside for an upcoming meal" },
];

export const recentOrders: Order[] = [
  { id: "recent-1", date: "24 Nov 2026", meal: "Dal bhat set", status: "collected", price: 180 },
  { id: "recent-2", date: "25 Nov 2026", meal: "Veg momo", status: "collected", price: 150 },
  { id: "recent-3", date: "26 Nov 2026", meal: "Chicken curry", status: "cancelled", price: 220 },
  { id: "recent-4", date: "27 Nov 2026", meal: "Veg thali", status: "ordered", price: 170 },
];

export const allOrders: Order[] = [
  { id: "order-1", date: "27 Nov 2026", meal: "Veg thali", status: "collected", price: 170 },
  { id: "order-2", date: "26 Nov 2026", meal: "Chicken curry", status: "cancelled", price: 220 },
  { id: "order-3", date: "25 Nov 2026", meal: "Veg momo", status: "collected", price: 150 },
  { id: "order-4", date: "24 Nov 2026", meal: "Dal bhat set", status: "collected", price: 180 },
  { id: "order-5", date: "19 Nov 2026", meal: "Veg thali", status: "charged", price: 170 },
  { id: "order-6", date: "17 Nov 2026", meal: "Khichdi set", status: "missed", price: 140 },
  { id: "order-7", date: "30 Nov 2026", meal: "Dal bhat set", status: "ordered", price: 180 },
];

export const transactions: Transaction[] = [
  { id: "txn-1", date: "26 Oct 2026", description: "Dal Bhat Set · lunch", type: "debit", amount: 240 },
  { id: "txn-2", date: "22 Oct 2026", description: "Meal charge correction", type: "credit", amount: 240 },
  { id: "txn-3", date: "21 Oct 2026", description: "Dal Bhat Set · lunch", type: "debit", amount: 240 },
  { id: "txn-4", date: "12 Oct 2026", description: "Account deposit · top-up", type: "credit", amount: 400 },
  { id: "txn-5", date: "01 Oct 2026", description: "Account deposit · opening", type: "credit", amount: 600 },
];

export const notifications: Notification[] = [
  {
    id: "notif-1",
    title: "Order confirmed",
    body: "Your Dal bhat set for 30 Nov is confirmed.",
    time: "10 min ago",
    unread: true,
  },
  {
    id: "notif-2",
    title: "Cutoff reminder",
    body: "Order or cancel before 10:00 AM today.",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: "notif-3",
    title: "Balance updated",
    body: "Rs. 240 was returned to your balance.",
    time: "22 Oct",
    unread: false,
  },
  {
    id: "notif-4",
    title: "Welcome to LunchDesk",
    body: "Your subscription is active with Rs. 1000.",
    time: "1 Oct",
    unread: false,
  },
];
