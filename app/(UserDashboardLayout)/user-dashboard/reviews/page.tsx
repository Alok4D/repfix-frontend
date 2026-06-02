"use client";

import { DashboardPagination } from "@/components/common/DashboardPagination";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import {
  useCreateReviewMutation,
  useDeleteReviewMutation,
  useGetReviewsQuery,
  useLazyGetSingleReviewQuery,
  useUpdateReviewMutation,
} from "@/lib/feature/review/reviewApi";
import { IReview } from "@/lib/types/review";
import {
  Eye,
  Loader2,
  MessageSquareText,
  PencilLine,
  Star,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

const ITEMS_PER_PAGE = 10;
const MIN_RATING = 1;
const MAX_RATING = 5;

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const formatRating = (value: number) =>
  Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1);

const getInitials = (name?: string) => {
  if (!name) return "UR";
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const renderStar = (value: number, starIndex: number, size = 20) => {
  if (value >= starIndex) {
    return <Star size={size} className="text-amber-400 fill-amber-400" />;
  }

  if (value >= starIndex - 0.5) {
    return (
      <span className="relative inline-flex">
        <Star size={size} className="text-slate-600 fill-slate-800/50" />
        <span className="absolute inset-0 w-1/2 overflow-hidden">
          <Star size={size} className="text-amber-400 fill-amber-400" />
        </span>
      </span>
    );
  }

  return <Star size={size} className="text-slate-600 fill-transparent" />;
};

export default function ReviewsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const { data: meData } = useGetMeQuery(undefined);
  const currentUserId = meData?.data?.id;

  const {
    data: reviewsData,
    isLoading: isReviewsLoading,
    isFetching: isReviewsFetching,
  } = useGetReviewsQuery({
    page: currentPage,
    limit: ITEMS_PER_PAGE,
    sortBy: "createdAt",
    sortOrder,
  });
  const [createReview, { isLoading: isCreating }] = useCreateReviewMutation();
  const [updateReview, { isLoading: isUpdating }] = useUpdateReviewMutation();
  const [deleteReview, { isLoading: isDeleting }] = useDeleteReviewMutation();
  const [getSingleReview, { data: singleReviewData, isFetching: isSingleLoading }] =
    useLazyGetSingleReviewQuery();

  const reviews = useMemo(() => reviewsData?.data ?? [], [reviewsData?.data]);
  const meta = reviewsData?.meta;
  const totalReviews = Number(meta?.total) || reviews.length;
  const totalPages = Math.max(
    1,
    Number(meta?.totalPage) || Math.ceil(totalReviews / ITEMS_PER_PAGE),
  );
  const avgRating = useMemo(() => {
    if (!reviews.length) return 0;
    const total = reviews.reduce((sum, item) => sum + item.rating, 0);
    return total / reviews.length;
  }, [reviews]);

  const resetForm = () => {
    setEditingReviewId(null);
    setComment("");
    setRating(5);
    setHoverRating(null);
  };

  const validateReview = (payload: { rating: number; comment: string }) => {
    if (
      payload.rating < MIN_RATING ||
      payload.rating > MAX_RATING ||
      Math.round(payload.rating * 2) !== payload.rating * 2
    ) {
      toast.error("Rating must be between 1 and 5 with 0.5 steps.");
      return false;
    }

    if (payload.comment.trim().length < 5) {
      toast.error("Please write at least 5 characters in your review.");
      return false;
    }

    return true;
  };

  const handleCreateOrUpdate = async () => {
    const payload = {
      rating,
      comment: comment.trim(),
    };

    if (!validateReview(payload)) return;

    try {
      if (editingReviewId) {
        await updateReview({ id: editingReviewId, payload }).unwrap();
        toast.success("Review updated successfully.");
      } else {
        await createReview(payload).unwrap();
        toast.success("Review submitted successfully.");
      }

      resetForm();
      setCurrentPage(1);
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: string } }).data?.message ===
          "string"
          ? (error as { data?: { message?: string } }).data?.message
          : "Failed to save review.";
      toast.error(message);
    }
  };

  const handleEdit = (review: IReview) => {
    setEditingReviewId(review.id);
    setComment(review.comment);
    setRating(review.rating);
    setHoverRating(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteReview(id).unwrap();
      toast.success("Review deleted successfully.");

      if (editingReviewId === id) {
        resetForm();
      }
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: string } }).data?.message ===
          "string"
          ? (error as { data?: { message?: string } }).data?.message
          : "Failed to delete review.";
      toast.error(message);
    } finally {
      setDeleteTargetId(null);
    }
  };

  const handleOpenDetails = async (id: string) => {
    setSelectedReviewId(id);
    setDetailsOpen(true);
    await getSingleReview(id);
  };

  const displayRating = hoverRating ?? rating;
  const isSubmitting = isCreating || isUpdating;
  const selectedReview = singleReviewData?.data;

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className="space-y-8 pb-10">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">Reviews</h1>
        <p className="text-sm text-slate-400 mt-1">
          Share your experience and manage your submitted reviews.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <section className="xl:col-span-2 rounded-2xl border border-white/5 bg-[#1e293b]/30 p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {editingReviewId ? "Update Your Review" : "Write a Review"}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Rating supports 0.5 steps, from 1.0 to 5.0.
              </p>
            </div>
            {editingReviewId ? (
              <Button
                type="button"
                variant="outline"
                className="border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800/70"
                onClick={resetForm}
              >
                Cancel Edit
              </Button>
            ) : null}
          </div>

          <div className="space-y-3">
            <div
              className="flex items-center gap-1"
              onMouseLeave={() => setHoverRating(null)}
            >
              {Array.from({ length: 5 }, (_, index) => {
                const starIndex = index + 1;
                const leftHalfValue = starIndex === 1 ? 1 : starIndex - 0.5;
                const rightHalfValue = starIndex;
                return (
                  <div key={starIndex} className="relative h-8 w-8">
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      {renderStar(displayRating, starIndex, 24)}
                    </span>
                    <button
                      type="button"
                      aria-label={`Rate ${leftHalfValue}`}
                      className="absolute left-0 top-0 h-full w-1/2"
                      onMouseEnter={() => setHoverRating(leftHalfValue)}
                      onFocus={() => setHoverRating(leftHalfValue)}
                      onClick={() => {
                        setRating(leftHalfValue);
                        setHoverRating(null);
                      }}
                    />
                    <button
                      type="button"
                      aria-label={`Rate ${rightHalfValue}`}
                      className="absolute right-0 top-0 h-full w-1/2"
                      onMouseEnter={() => setHoverRating(rightHalfValue)}
                      onFocus={() => setHoverRating(rightHalfValue)}
                      onClick={() => {
                        setRating(rightHalfValue);
                        setHoverRating(null);
                      }}
                    />
                  </div>
                );
              })}
              <span className="ml-2 text-sm font-semibold text-amber-400">
                {formatRating(displayRating)}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-slate-500 font-medium">
              Comment
            </label>
            <Textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Tell us about your experience..."
              className="min-h-[120px] bg-[#0b1120]/60 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-[#319EF6]/40"
              maxLength={500}
            />
            <div className="text-right text-[11px] text-slate-500">
              {comment.length}/500
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              type="button"
              onClick={handleCreateOrUpdate}
              disabled={isSubmitting}
              className="bg-[#319EF6] hover:bg-blue-500 text-white min-w-[140px]"
            >
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </span>
              ) : editingReviewId ? (
                "Update Review"
              ) : (
                "Submit Review"
              )}
            </Button>
          </div>
        </section>

        <aside className="rounded-2xl border border-white/5 bg-[#1e293b]/30 p-6 space-y-5">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Reviews Summary
          </h3>

          <div className="rounded-xl border border-white/5 bg-[#0b1120]/60 p-4">
            <p className="text-xs text-slate-500 mb-1">Average (Current Page)</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">
                  {formatRating(avgRating || 0)}
                </span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, index) => (
                    <span key={`avg-star-${index + 1}`}>
                      {renderStar(avgRating, index + 1, 16)}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/5 bg-[#0b1120]/60 p-4">
              <p className="text-[11px] text-slate-500">Total Reviews</p>
              <p className="text-xl font-semibold text-white mt-1">{totalReviews}</p>
            </div>
            <div className="rounded-xl border border-white/5 bg-[#0b1120]/60 p-4">
              <p className="text-[11px] text-slate-500">Current Page</p>
              <p className="text-xl font-semibold text-white mt-1">{reviews.length}</p>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            Reviews are shown with newest items first by default. You can edit or delete
            your own reviews anytime.
          </p>
        </aside>
      </div>

      <section className="rounded-2xl border border-white/5 bg-[#1e293b]/30 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-white">All Reviews</h2>
            <p className="text-xs text-slate-500 mt-1">
              Showing {reviews.length} of {totalReviews} total reviews
            </p>
          </div>

          <div className="w-full md:w-[220px]">
            <Select
              value={sortOrder}
              onValueChange={(value) => {
                setSortOrder(value === "asc" ? "asc" : "desc");
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className="bg-[#0b1120]/60 border-white/10 text-slate-300">
                <SelectValue placeholder="Sort order" />
              </SelectTrigger>
              <SelectContent className="bg-[#0f172a] border-slate-700 text-slate-200">
                <SelectItem value="desc">Newest First</SelectItem>
                <SelectItem value="asc">Oldest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {isReviewsLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/5 bg-[#0b1120]/60 p-5 space-y-3"
              >
                <Skeleton className="h-5 w-40 bg-slate-800/70" />
                <Skeleton className="h-4 w-full bg-slate-800/70" />
                <Skeleton className="h-4 w-3/4 bg-slate-800/70" />
              </div>
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="min-h-[220px] rounded-xl border border-dashed border-slate-700/70 bg-[#0b1120]/50 flex flex-col items-center justify-center text-center p-8">
            <MessageSquareText className="h-10 w-10 text-slate-600 mb-3" />
            <p className="text-white font-medium">No reviews available yet.</p>
            <p className="text-xs text-slate-500 mt-1">
              Be the first one to leave a review.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => {
              const isOwnReview = review.userId === currentUserId;

              return (
                <article
                  key={review.id}
                  className="rounded-xl border border-white/5 bg-[#0b1120]/60 p-5 hover:border-slate-700 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <Avatar className="size-10 border border-slate-700">
                        <AvatarImage src={review.user?.profilePicture} alt={review.user?.name} />
                        <AvatarFallback className="bg-slate-800 text-slate-300">
                          {getInitials(review.user?.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-semibold text-white truncate">
                            {review.user?.name || "Anonymous User"}
                          </p>
                          <span className="text-[11px] text-slate-500">
                            {formatDate(review.createdAt)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }, (_, index) => (
                              <span key={`${review.id}-star-${index + 1}`}>
                                {renderStar(review.rating, index + 1, 16)}
                              </span>
                            ))}
                          </div>
                          <span className="text-xs font-medium text-amber-400">
                            {formatRating(review.rating)}
                          </span>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed mt-3 break-words">
                          {review.comment}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        className="border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800/80"
                        onClick={() => handleOpenDetails(review.id)}
                      >
                        <Eye className="h-4 w-4 mr-2" /> View
                      </Button>

                      {isOwnReview ? (
                        <>
                          <Button
                            type="button"
                            variant="outline"
                            className="border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800/80"
                            onClick={() => handleEdit(review)}
                          >
                            <PencilLine className="h-4 w-4 mr-2" /> Edit
                          </Button>

                          <AlertDialog
                            open={deleteTargetId === review.id}
                            onOpenChange={(open) =>
                              setDeleteTargetId(open ? review.id : null)
                            }
                          >
                            <AlertDialogTrigger asChild>
                              <Button
                                type="button"
                                variant="destructive"
                                className="bg-red-900/20 text-red-400 hover:bg-red-800/30 border border-red-500/20"
                              >
                                <Trash2 className="h-4 w-4 mr-2" /> Delete
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="bg-[#0f172a] border-slate-700 text-white">
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete this review?</AlertDialogTitle>
                                <AlertDialogDescription className="text-slate-400">
                                  This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 hover:text-white">
                                  Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction
                                  className="bg-red-600 hover:bg-red-700"
                                  onClick={() => handleDelete(review.id)}
                                  disabled={isDeleting}
                                >
                                  {isDeleting ? (
                                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                  ) : null}
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {totalPages > 1 ? (
          <DashboardPagination
            className="pt-8"
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        ) : null}
      </section>

      <Dialog
        open={detailsOpen}
        onOpenChange={(open) => {
          setDetailsOpen(open);
          if (!open) setSelectedReviewId(null);
        }}
      >
        <DialogContent className="max-w-xl bg-[#0f172a] border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>Review Details</DialogTitle>
            <DialogDescription className="text-slate-400">
              Full details of the selected review.
            </DialogDescription>
          </DialogHeader>

          {isSingleLoading ? (
            <div className="space-y-3 py-2">
              <Skeleton className="h-5 w-40 bg-slate-800/80" />
              <Skeleton className="h-4 w-full bg-slate-800/80" />
              <Skeleton className="h-4 w-11/12 bg-slate-800/80" />
            </div>
          ) : selectedReview ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar className="size-10 border border-slate-700">
                  <AvatarImage
                    src={selectedReview.user?.profilePicture}
                    alt={selectedReview.user?.name}
                  />
                  <AvatarFallback className="bg-slate-800 text-slate-300">
                    {getInitials(selectedReview.user?.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {selectedReview.user?.name || "Anonymous User"}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatDate(selectedReview.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, index) => (
                    <span key={`selected-review-star-${index + 1}`}>
                      {renderStar(selectedReview.rating, index + 1, 18)}
                    </span>
                  ))}
                </div>
                <span className="text-sm font-semibold text-amber-400">
                  {formatRating(selectedReview.rating)}
                </span>
              </div>

              <div className="rounded-xl border border-white/5 bg-[#111827] p-4">
                <p className="text-sm text-slate-200 leading-relaxed">
                  {selectedReview.comment}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-700 p-6 text-center text-slate-400">
              Review details not available for ID: {selectedReviewId}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {isReviewsFetching ? (
        <div className="fixed bottom-6 right-6 px-3 py-2 rounded-lg bg-[#0f172a]/90 border border-slate-700 text-xs text-slate-300 flex items-center gap-2">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          Refreshing reviews...
        </div>
      ) : null}
    </div>
  );
}
