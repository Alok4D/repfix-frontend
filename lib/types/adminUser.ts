export type TAdminUserOrder = {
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

export type TAdminUserPayment = {
    id?: string;
    userId: string;
    orderId: string;
    paymentStatus: string;
    amount: number;
    currency: string;
    transactionId: string | null;
    gateway: string;
    paymentData?: any;
    createdAt: string;
    updatedAt: string;
};

export type TAdminUser = {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
    profilePicture: string;
    createdAt: string;
    updatedAt: string;
    orders: number;
    wallet: number;
    Phone?: string;
    permissions?: any;
};

export type TAdminSingleUser = {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
    permissions: any;
    Phone: string;
    profilePicture: string;
    createdAt: string;
    updatedAt: string;
    orders: TAdminUserOrder[];
    payments: TAdminUserPayment[];
    walletBalance: number;
    walletLedger: TAdminUserPayment[];
};

export type TAdminUsersResponse = {
    statusCode: number;
    success: boolean;
    message: string;
    data: {
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPage: number;
        };
        data: TAdminUser[];
    };
};

export type TAdminSingleUserResponse = {
    statusCode: number;
    success: boolean;
    message: string;
    data: TAdminSingleUser;
};
