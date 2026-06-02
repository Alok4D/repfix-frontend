import baseApi from "@/lib/api/baseApi";
import {
  IReviewListResponse,
  IReviewMutationResponse,
  IReviewPayload,
  IReviewQueryParams,
  IReviewSingleResponse,
} from "@/lib/types/review";

export const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getReviews: builder.query<IReviewListResponse, IReviewQueryParams>({
      query: (params) => ({
        url: "/reviews",
        method: "GET",
        params,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map((review) => ({
                type: "Review" as const,
                id: review.id,
              })),
              { type: "Review" as const, id: "LIST" },
            ]
          : [{ type: "Review" as const, id: "LIST" }],
    }),
    getPublicReviews: builder.query<IReviewListResponse, void>({
      query: () => ({
        url: "/reviews",
        method: "GET",
        headers: {
          "x-skip-auth": "true",
        },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map((review) => ({
                type: "Review" as const,
                id: review.id,
              })),
              { type: "Review" as const, id: "PUBLIC_LIST" },
            ]
          : [{ type: "Review" as const, id: "PUBLIC_LIST" }],
    }),
    getSingleReview: builder.query<IReviewSingleResponse, string>({
      query: (id) => ({
        url: `/reviews/${id}`,
        method: "GET",
      }),
      providesTags: (result, _error, id) => [{ type: "Review", id: result?.data.id || id }],
    }),
    createReview: builder.mutation<IReviewMutationResponse, IReviewPayload>({
      query: (payload) => ({
        url: "/reviews",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [
        { type: "Review", id: "LIST" },
        { type: "Review", id: "PUBLIC_LIST" },
      ],
    }),
    updateReview: builder.mutation<
      IReviewMutationResponse,
      { id: string; payload: IReviewPayload }
    >({
      query: ({ id, payload }) => ({
        url: `/reviews/${id}`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Review", id },
        { type: "Review", id: "LIST" },
        { type: "Review", id: "PUBLIC_LIST" },
      ],
    }),
    deleteReview: builder.mutation<IReviewMutationResponse, string>({
      query: (id) => ({
        url: `/reviews/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Review", id },
        { type: "Review", id: "LIST" },
        { type: "Review", id: "PUBLIC_LIST" },
      ],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetReviewsQuery,
  useGetPublicReviewsQuery,
  useLazyGetSingleReviewQuery,
  useCreateReviewMutation,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;
