/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IUserPermissions {
  users: {
    viewUsers: boolean;
    suspendUsers: boolean;
  };
  orders: {
    viewAllOrders: boolean;
    updateOrderStatus: boolean;

    cancelOrders: boolean;
  };
  payments: {
    viewTransactions: boolean;
    refundPayments: boolean;
  };
}

export interface IUserOrder {
  id: string;
  orderId: string;
  userId: string;
  workflowId: string | null;
  serviceName: string;
  assignedTo: string | null;
  status: "PENDING" | "COMPLETED" | "CANCELLED" | "IN_PROGRESS"; // Added common statuses based on JSON
  paymentStatus: "UNPAID" | "PAID" | "REFUNDED";
  amount: number;
  createdAt: string;
  updatedAt: string;
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "USER";
  status: "ACTIVE" | "SUSPENDED" | "DELETED";
  permissions: IUserPermissions;
  Phone: string;
  profilePicture: string;
  createdAt: string;
  updatedAt: string;
  orders: IUserOrder[];
  payments: any[]; // Adjust if you have a specific payment type
  totalSpent: number;
  walletBalance: number;
  walletLedger: any[]; // Adjust if you have a specific ledger type
}

export interface ICurrentUserResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IUser;
}

// Old interfaces kept for compatibility if used elsewhere, but renamed/commented if necessary
// Or just replaced if we are sure.
export interface Order {
  id: string;
  service: string;
  status: "Pending" | "Canceled" | "Completed";
  payment: "Paid" | "Refunded";
  date: string;
}

export interface Transaction {
  id: string;
  type: "Payment" | "Credit" | "Deposit";
  amount: number;
  status: "Completed";
  date: string;
  description: string;
}
