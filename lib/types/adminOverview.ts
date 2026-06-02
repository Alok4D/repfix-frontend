/* R type start */
export type TAdminOverviewData = {
    totalUser: number;
    refundedAmount: number;
    totalOrder: number;
    revenue: number;
    pendingOrders: number;
    inProgressOrders: number;
    completedOrders: number;
    refundRequestsCount: number;
};

export type TAdminOverviewResponse = {
    statusCode: number;
    success: boolean;
    message: string;
    data: TAdminOverviewData;
};

export type TServicePerformance = {
    serviceName: string;
    totalOrders: number;
    completed: number;
    revenue: number;
    refunds: number;
    netRevenue: number;
};

export type TServicePerformanceResponse = {
    statusCode: number;
    success: boolean;
    message: string;
    data: TServicePerformance[];
    meta?: {
        page: number;
        limit: number;
        total: number;
        totalPage: number;
    };
};
/* r type end */
