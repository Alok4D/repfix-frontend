import { TOrder } from "./adminOrders";

export interface TDashboardAnalytics {
    totalBalance: number;
    totalOrder: number;
    pendingOrders: number;
    inProgressOrders: number;
    completedOrders: number;
    cancelledOrders: number;
    activeOrders: number;
    requiresAction: number;
    recentOrders: TOrder[];
    recentPayments: any[];
}

export interface TDashboardResponse {
    statusCode: number;
    success: boolean;
    message: string;
    data: TDashboardAnalytics;
}
