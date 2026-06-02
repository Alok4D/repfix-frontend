/* R type start */
export type TOrderUser = {
    id: string;
    name: string;
    email: string;
    profilePicture: string;
};

export type TOrder = {
    id: string;
    orderId: string;
    userId: string;
    workflowId: string;
    serviceName: string;
    assignedTo: string | null;
    status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
    paymentStatus: "PAID" | "UNPAID";
    amount: number;
    adminNote: string | null;
    createdAt: string;
    updatedAt: string;
    unreadMessagesCount: number;
    user: TOrderUser;
    workflow: any | null;
};

export type TAdminOrdersResponse = {
    statusCode: number;
    success: boolean;
    message: string;
    data: TOrder[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPage: number;
    };
};
/* r type end */
