import { TOrder } from "./adminOrders";

/* R type start */
export type TWorkflow = {
    id: string;
    threadId: string;
    userQuery: string;
    step: string;
    conversationStage: string;
    nextQuestion: string | null;
    isWaitingForUser: boolean;
    isComplete: boolean;
    reviewPayload: any | null;
    availablePlatforms: any | null;
    finalReport: string; // JSON string encoded
    createdAt: string;
    userId: string;
};

export type TAdminSingleOrderResponse = {
    statusCode: number;
    success: boolean;
    message: string;
    data: TOrder & { workflow: TWorkflow | null };
};
/* r type end */
