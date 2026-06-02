import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const aiApi = createApi({
  reducerPath: "aiApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_AI_BASE_URL || "http://204.197.173.4:8074/api",
  }),
  endpoints: (builder) => ({
    chat: builder.mutation({
      query: (body) => ({
        url: "/reputation/workflow/chat",
        method: "POST",
        body,
      }),
    }),
    reviewAction: builder.mutation({
      query: (body) => ({
        url: "/reputation/workflow/review-action",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useChatMutation, useReviewActionMutation } = aiApi;
