/* R type start */
export type TActivityLogUser = {
    id: string;
    name: string;
    email: string;
    profilePicture: string;
};

export type TActivityAction = "CREATE" | "UPDATE" | "DELETE" | "STATUS_CHANGE" | "REFUND";
export type TActivityModule = "ORDER" | "USER" | "PAYMENT" | "SERVICE" | "EMPLOYEE" | "ROLE" | "SYSTEM";

export type TActivityLog = {
    id: string;
    userId: string | null;
    module: TActivityModule;
    action: TActivityAction;
    message: string;
    entityId: string;
    entityType: string;
    changes: Record<string, unknown> | null;
    ipAddress: string | null;
    userAgent: string | null;
    createdAt: string;
    user: TActivityLogUser | null;
};

export type TAdminActivityLogResponse = {
    statusCode: number;
    success: boolean;
    message: string;
    data: TActivityLog[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPage: number;
    };
};
/* r type end */
