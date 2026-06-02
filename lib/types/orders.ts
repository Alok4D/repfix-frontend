export type OrderStatus = "Pending" | "In Progress" | "Completed" | "Cancelled";
export type PaymentStatus = "Paid" | "Unpaid" | "Refunded";

export const statusOptions: OrderStatus[] = [
  "Pending",
  "In Progress",
  "Completed",
  "Cancelled",
];
export const employeeOptions = [
  "Unassigned",
  "Mike Brown",
  "Sarah Connor",
  "John Doe",
];
