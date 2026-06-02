import baseApi from "@/lib/api/baseApi";

export type TContact = {
    id: string;
    name: string;
    email: string;
    topic: string;
    message: string;
    createdAt: string;
    updatedAt: string;
};

export type TContactPayload = {
    name: string;
    email: string;
    topic: string;
    message: string;
};

export const contactApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        createContact: builder.mutation<{ success: boolean; message: string; data: TContact }, TContactPayload>({
            query: (payload) => ({
                url: "/contacts",
                method: "POST",
                body: payload,
            }),
            invalidatesTags: ["Contact"],
        }),
    }),
    overrideExisting: true,
});

export const { useCreateContactMutation } = contactApi;
