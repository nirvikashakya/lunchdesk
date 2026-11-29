import type { AdminEmployee, AdminOrder, DailyReport, Meal, MenuItem, Notification, Order, PrepareItem, Transaction } from "./types";

/** Mock data for the November 2026 prototype. */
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
  { label: "Available balance", value: "Rs. 760", note: "Includes reserved meals" },
  { label: "Next cutoff", value: "10:00 AM", note: "Order or cancel before this time" },
  { label: "Meals this month", value: "12", note: "November 2026" },
];

export const balanceStats = [
  { label: "Current balance", value: "Rs. 760", note: "Includes Rs. 240 reserved for meals" },
  { label: "Total deposited", value: "Rs. 1,000", note: "Deposits received into your account" },
  { label: "Reserved", value: "Rs. 240", note: "Set aside for an upcoming meal" },
];

export const allOrders: Order[] = [
  { id: "order-1", date: "27 Nov 2026", meal: "Veg thali", status: "ordered", price: 170 },
  { id: "order-2", date: "26 Nov 2026", meal: "Chicken curry", status: "cancelled", price: 220 },
  { id: "order-3", date: "25 Nov 2026", meal: "Veg momo", status: "collected", price: 150 },
  { id: "order-4", date: "24 Nov 2026", meal: "Dal bhat set", status: "collected", price: 180 },
  { id: "order-5", date: "19 Nov 2026", meal: "Veg thali", status: "charged", price: 170 },
  { id: "order-6", date: "17 Nov 2026", meal: "Khichdi set", status: "missed", price: 140 },
  { id: "order-7", date: "16 Nov 2026", meal: "Dal bhat set", status: "collected", price: 180 },
  { id: "order-8", date: "30 Nov 2026", meal: "Dal bhat set", status: "ordered", price: 180 },
];

export const recentOrders = allOrders.slice(0, 4).reverse();

export const transactions: Transaction[] = [
  { id: "txn-1", date: "26 Nov 2026", description: "Dal bhat set - lunch", type: "debit", amount: 240 },
  { id: "txn-2", date: "22 Nov 2026", description: "Meal charge correction", type: "credit", amount: 240 },
  { id: "txn-3", date: "21 Nov 2026", description: "Dal bhat set - lunch", type: "debit", amount: 240 },
  { id: "txn-4", date: "12 Nov 2026", description: "Account deposit - top-up", type: "credit", amount: 400 },
  { id: "txn-5", date: "01 Nov 2026", description: "Account deposit - opening", type: "credit", amount: 600 },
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
    time: "22 Nov",
    unread: false,
  },
  {
    id: "notif-4",
    title: "Welcome to LunchDesk",
    body: "Your subscription is active with Rs. 1000.",
    time: "1 Nov",
    unread: false,
  },
];



export const adminUser = {
  initials: "LA",
  name: "Lunch administrator",
  role: "Admin workspace",
};

export const adminEmployees: AdminEmployee[] = [
  { id: "EMP-1042", name: "Maya Chen", email: "maya.chen@company.com", department: "Design", balance: 760, status: "active" },
  { id: "EMP-1086", name: "Aarav Sharma", email: "aarav.sharma@company.com", department: "Engineering", balance: 540, status: "active" },
  { id: "EMP-1124", name: "Priya Thapa", email: "priya.thapa@company.com", department: "Finance", balance: 320, status: "active" },
  { id: "EMP-1038", name: "Rohan Singh", email: "rohan.singh@company.com", department: "Operations", balance: 680, status: "active" },
  { id: "EMP-1172", name: "Sneha Gurung", email: "sneha.gurung@company.com", department: "Marketing", balance: 410, status: "active" },
  { id: "EMP-1095", name: "Daniel Park", email: "daniel.park@company.com", department: "Product", balance: 920, status: "active" },
  { id: "EMP-1180", name: "Anika Rai", email: "anika.rai@company.com", department: "People", balance: 250, status: "active" },
  { id: "EMP-1101", name: "Suman Karki", email: "suman.karki@company.com", department: "Engineering", balance: 0, status: "inactive" },
  { id: "EMP-1019", name: "Nisha Shrestha", email: "nisha.shrestha@company.com", department: "Support", balance: 590, status: "active" },
  { id: "EMP-1143", name: "Kiran Tamang", email: "kiran.tamang@company.com", department: "Finance", balance: 730, status: "active" },
];

export const adminOrders: AdminOrder[] = [
  { id: "admin-order-1", date: "28 Nov 2026", employeeId: "EMP-1042", employeeName: "Maya Chen", meal: "Dal bhat set", status: "ordered", collectionStatus: "collected", price: 180 },
  { id: "admin-order-2", date: "28 Nov 2026", employeeId: "EMP-1086", employeeName: "Aarav Sharma", meal: "Veg thali", status: "ordered", collectionStatus: "collected", price: 170 },
  { id: "admin-order-3", date: "28 Nov 2026", employeeId: "EMP-1124", employeeName: "Priya Thapa", meal: "Veg momo", status: "ordered", collectionStatus: "pending", price: 150 },
  { id: "admin-order-4", date: "28 Nov 2026", employeeId: "EMP-1038", employeeName: "Rohan Singh", meal: "Chicken curry", status: "ordered", collectionStatus: "collected", price: 220 },
  { id: "admin-order-5", date: "28 Nov 2026", employeeId: "EMP-1172", employeeName: "Sneha Gurung", meal: "Khichdi set", status: "ordered", collectionStatus: "pending", price: 160 },
  { id: "admin-order-6", date: "28 Nov 2026", employeeId: "EMP-1095", employeeName: "Daniel Park", meal: "Dal bhat set", status: "ordered", collectionStatus: "collected", price: 180 },
  { id: "admin-order-7", date: "28 Nov 2026", employeeId: "EMP-1180", employeeName: "Anika Rai", meal: "Veg thali", status: "ordered", collectionStatus: "collected", price: 170 },
  { id: "admin-order-8", date: "28 Nov 2026", employeeId: "EMP-1101", employeeName: "Suman Karki", meal: "Veg momo", status: "ordered", collectionStatus: "pending", price: 150 },
  { id: "admin-order-9", date: "28 Nov 2026", employeeId: "EMP-1019", employeeName: "Nisha Shrestha", meal: "Chicken curry", status: "ordered", collectionStatus: "collected", price: 220 },
  { id: "admin-order-10", date: "28 Nov 2026", employeeId: "EMP-1143", employeeName: "Kiran Tamang", meal: "Khichdi set", status: "ordered", collectionStatus: "collected", price: 160 },
  { id: "admin-order-11", date: "28 Nov 2026", employeeId: "EMP-1042", employeeName: "Maya Chen", meal: "Veg momo", status: "ordered", collectionStatus: "pending", price: 150 },
  { id: "admin-order-12", date: "28 Nov 2026", employeeId: "EMP-1086", employeeName: "Aarav Sharma", meal: "Dal bhat set", status: "ordered", collectionStatus: "collected", price: 180 },
];

const adminCollectedCount = adminOrders.filter((order) => order.collectionStatus === "collected").length;
const adminPendingCount = adminOrders.length - adminCollectedCount;
const adminRevenue = adminOrders.reduce((total, order) => total + order.price, 0);

export const adminDashboardStats: { label: string; value: string; note: string }[] = [
  { label: "Orders today", value: String(adminOrders.length), note: "28 November 2026" },
  { label: "Collected", value: String(adminCollectedCount), note: "Meals collected" },
  { label: "Pending", value: String(adminPendingCount), note: "Awaiting collection" },
  { label: "Revenue", value: `Rs. ${adminRevenue.toLocaleString("en-IN")}`, note: "Today's lunch orders" },
];
export const menuItems: MenuItem[] = Array.from({ length: 30 }, (_, index) => {
  const day = index + 1;
  const date = new Date(Date.UTC(2026, 10, day));
  if (date.getUTCDay() === 0 || date.getUTCDay() === 6) return null;

  const meal = meals[(day - 2) % meals.length];
  return {
    id: `menu-${day}`,
    date: `${String(day).padStart(2, "0")} Nov 2026`,
    meal: meal.name,
    price: meal.price,
  };
}).filter((item): item is MenuItem => item !== null);

export const prepareDate = "29 Nov 2026";
export const prepareHasMenu = false;
export const prepareList: PrepareItem[] = meals.map((meal) => ({
  meal: meal.name,
  quantity: 0,
  price: meal.price,
}));
export const prepareTotal = prepareList.reduce((total, item) => total + item.quantity, 0);

const monthlyOrders: Order[] = [...allOrders, ...adminOrders];

export const novemberDailyReports: DailyReport[] = Array.from({ length: 30 }, (_, index) => {
  const day = index + 1;
  const dayOrders = monthlyOrders.filter((order) => Number(order.date.slice(0, 2)) === day);
  return {
    date: `${String(day).padStart(2, "0")} Nov 2026`,
    meals: dayOrders.length,
    revenue: dayOrders.reduce((total, order) => total + order.price, 0),
  };
});

export const novemberTotalRevenue = novemberDailyReports.reduce(
  (total, report) => total + report.revenue,
  0,
);