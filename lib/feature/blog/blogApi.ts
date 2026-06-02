import baseApi from "@/lib/api/baseApi";

export type TAuthor = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  Phone: string;
  profilePicture: string;
  createdAt: string;
};

export type TBlog = {
  id: string;
  title: string;
  content: string;
  image: string;
  authorId: string;
  isPublished: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  author: TAuthor;
};

export type TMeta = {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
};

export type TBlogResponse = {
  success: boolean;
  message: string;
  data: TBlog[];
  meta: TMeta;
};

export const blogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBlogs: builder.query<TBlogResponse, void>({
      query: () => ({
        url: "/blogs",
        method: "GET",
      }),
      providesTags: ["Blog"],
    }),
    getSingleBlog: builder.query<any, string>({
      query: (id) => ({
        url: `/blogs/${id}`,
        method: "GET",
      }),
      providesTags: ["Blog"],
    }),
    deleteBlog: builder.mutation<any, string>({
      query: (id) => ({
        url: `/blogs/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Blog"],
    }),
    createBlog: builder.mutation<any, FormData>({
      query: (payload) => ({
        url: "/blogs",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Blog"],
    }),
    updateBlog: builder.mutation<any, { id: string; body: FormData }>({
      query: ({ id, body }) => ({
        url: `/blogs/${id}`,
        method: "PATCH",
        body: body,
      }),
      invalidatesTags: ["Blog"],
    }),
  }),
});

export const {
  useGetBlogsQuery,
  useDeleteBlogMutation,
  useCreateBlogMutation,
  useGetSingleBlogQuery,
  useUpdateBlogMutation,
} = blogApi;
