"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { useGetPublicReviewsQuery } from "@/lib/feature/review/reviewApi";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import * as React from "react";

const formatDate = (value?: string) => {
  if (!value) return "";

  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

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

const formatRole = (role?: string) => {
  if (!role) return "Verified User";
  return role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();
};

const renderRatingStar = (rating: number, starIndex: number) => {
  if (rating >= starIndex) {
    return <Star className="h-5 w-5 text-amber-400 fill-amber-400" />;
  }

  if (rating >= starIndex - 0.5) {
    return (
      <span className="relative inline-flex h-5 w-5">
        <Star className="h-5 w-5 text-slate-500 fill-slate-700/70" />
        <span className="absolute inset-0 w-1/2 overflow-hidden">
          <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
        </span>
      </span>
    );
  }

  return <Star className="h-5 w-5 text-slate-500 fill-transparent" />;
};

export default function CustomersReviewRating() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [activeBtn, setActiveBtn] = React.useState<"prev" | "next" | null>(
    null,
  );

  const { data, isLoading, isFetching } = useGetPublicReviewsQuery();
  const reviews = React.useMemo(() => data?.data ?? [], [data?.data]);

  React.useEffect(() => {
    if (!api || reviews.length < 2) return;

    const intervalId = setInterval(() => {
      api.scrollNext();
    }, 4000);

    return () => clearInterval(intervalId);
  }, [api, reviews.length]);

  return (
    <section className="bg-[#0B111B] py-20 px-6 text-white" id="reviews">
      <div className="max-w-345 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-[#FFFFFF]">
            <span className="text-primary">Real People.</span> Real Results.
          </h2>
          <p className="text-[#A6A6A6] text-base md:text-lg">
            Feedback from users who used our services.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {isLoading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }, (_, index) => (
                <Card
                  key={`review-loading-${index + 1}`}
                  className="rounded-2xl border border-[#319EF666] bg-[#319EF60D] p-6"
                >
                  <div className="space-y-4 animate-pulse">
                    <div className="h-4 w-4/5 rounded bg-slate-700/70" />
                    <div className="h-4 w-3/5 rounded bg-slate-700/60" />
                    <div className="h-11 w-11 rounded-full bg-slate-700/70" />
                    <div className="h-4 w-2/5 rounded bg-slate-700/60" />
                  </div>
                </Card>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <Card className="rounded-2xl border border-[#319EF666] bg-[#319EF60D] p-8 text-center">
              <p className="text-slate-300">
                No reviews available right now. Please check again soon.
              </p>
            </Card>
          ) : (
            <Carousel
              setApi={setApi}
              opts={{
                align: "start",
                loop: reviews.length > 3,
              }}
              className="w-full relative"
            >
              <CarouselContent className="-ml-4">
                {reviews.map((review) => (
                  <CarouselItem
                    key={review.id}
                    className="pl-4 md:basis-1/2 lg:basis-1/3"
                  >
                    <Card
                      className="h-full overflow-hidden rounded-2xl"
                      style={{
                        display: "flex",
                        padding: "24px",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "16px",
                        border: "1px solid rgba(49, 158, 246, 0.40)",
                        background: "rgba(49, 158, 246, 0.05)",
                      }}
                    >
                      <Quote className="w-12 h-12 text-[#1E3A5F] fill-[#1E3A5F] opacity-50 rotate-180" />

                      <p className="text-gray-300 text-base leading-relaxed min-h-[96px] break-words">
                        &ldquo;{review.comment}&rdquo;
                      </p>

                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12 border-2 border-gray-700">
                          <AvatarImage
                            src={review.user?.profilePicture}
                            alt={review.user?.name}
                          />
                          <AvatarFallback>
                            {getInitials(review.user?.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-white">
                            {review.user?.name || "Anonymous User"}
                          </p>
                          <p className="text-sm text-gray-400">
                            {formatRole(review.user?.role)}
                          </p>
                        </div>
                      </div>

                      <div className="w-full flex items-center justify-between gap-3">
                        <div className="flex gap-1">
                          {Array.from({ length: 5 }, (_, index) => (
                            <span key={`${review.id}-star-${index + 1}`}>
                              {renderRatingStar(review.rating, index + 1)}
                            </span>
                          ))}
                        </div>
                        <span className="text-xs text-slate-400">
                          {formatDate(review.createdAt)}
                        </span>
                      </div>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>

              {reviews.length > 1 ? (
                <div className="flex justify-center gap-4 mt-12">
                  <Button
                    variant="default"
                    size="icon"
                    className={`border-none h-12 w-12 rounded-lg ${activeBtn === "prev" ? "bg-[#3B82F6] hover:bg-[#3B82F6]" : "bg-[#111827] hover:bg-gray-800"}`}
                    onClick={() => {
                      api?.scrollPrev();
                      setActiveBtn("prev");
                    }}
                  >
                    <ChevronLeft className="h-6 w-6 text-white" />
                  </Button>
                  <Button
                    variant="default"
                    size="icon"
                    className={`border-none h-12 w-12 rounded-lg ${activeBtn === "next" ? "bg-[#3B82F6] hover:bg-[#3B82F6]" : "bg-[#111827] hover:bg-gray-800"}`}
                    onClick={() => {
                      api?.scrollNext();
                      setActiveBtn("next");
                    }}
                  >
                    <ChevronRight className="h-6 w-6 text-white" />
                  </Button>
                </div>
              ) : null}
            </Carousel>
          )}
        </motion.div>
      </div>

      {isFetching && !isLoading ? (
        <div className="mx-auto mt-6 w-fit rounded-lg border border-slate-700 bg-[#0f172a]/80 px-3 py-2 text-xs text-slate-300">
          Refreshing reviews...
        </div>
      ) : null}
    </section>
  );
}
