/* R type start */
export type TPaymentUser = {
    id: string;
    name: string;
    email: string;
    profilePicture: string;
};

export type TPaymentOrder = {
    id: string;
    orderId: string;
    userId: string;
    workflowId: string;
    serviceName: string;
    assignedTo: string | null;
    status: string;
    paymentStatus: string;
    amount: number;
    createdAt: string;
    updatedAt: string;
};

export type TPayment = {
    id: string;
    userId: string;
    orderId: string;
    paymentStatus: string;
    amount: number;
    currency: string;
    transactionId: string | null;
    gateway: string;
    paymentData: Record<string, unknown> | null;
    refundedAmount: number | null;
    refundId: string | null;
    refundStatus: string | null;
    createdAt: string;
    updatedAt: string;
    user: TPaymentUser;
    order: TPaymentOrder;
};

export type TAdminPaymentResponse = {
    statusCode: number;
    success: boolean;
    message: string;
    data: TPayment[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPage: number;
    };
};

export type TSinglePaymentResponse = {
    statusCode: number;
    success: boolean;
    message: string;
    data: TPayment;
};
/* r type end */
