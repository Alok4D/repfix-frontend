import baseApi from "@/lib/api/baseApi";

export type TReputationWorkflowPayload = {
  thread_id: string;
  user_query: string;
  step: string;
  conversation_stage: string;
  next_question: string | null;
  is_waiting_for_user: boolean;
  is_complete: boolean;
  review_payload: any;
  available_platforms: string[];
  final_report: string;
};

export const reputationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getReputationWorkflows: builder.query<any, void>({
      query: () => ({
        url: "/reputation-workflow",
        method: "GET",
      }),
      providesTags: ["ReputationWorkflow"],
    }),
    getReputationWorkflowById: builder.query<any, string>({
      query: (id) => ({
        url: `/reputation-workflow/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "ReputationWorkflow", id }],
    }),
    saveReputationWorkflow: builder.mutation<any, TReputationWorkflowPayload>({
      query: (payload) => ({
        url: "/reputation-workflow",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["ReputationWorkflow", "Notification"],
    }),
    deleteReputationWorkflow: builder.mutation<any, string>({
      query: (id) => ({
        url: `/reputation-workflow/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ReputationWorkflow"],
    }),
  }),
  overrideExisting: true,
});

export const { 
  useSaveReputationWorkflowMutation, 
  useGetReputationWorkflowsQuery,
  useGetReputationWorkflowByIdQuery,
  useDeleteReputationWorkflowMutation
} = reputationApi;
