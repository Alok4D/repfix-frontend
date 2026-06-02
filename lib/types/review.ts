export interface IReviewUser {
  id: string;
  name: string;
  profilePicture?: string;
  role?: string;
}

export interface IReview {
  id: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
  user?: IReviewUser;
}

export interface IReviewMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface IReviewListResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IReview[];
  meta?: IReviewMeta;
}

export interface IReviewSingleResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IReview;
}

export interface IReviewMutationResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IReview;
}

export interface IReviewPayload {
  rating: number;
  comment: string;
}

export interface IReviewQueryParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}
