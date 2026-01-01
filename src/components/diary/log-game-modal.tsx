"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { format } from "date-fns"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { StatusButtonGroup } from "@/components/game/status-select"
import { RatingInput } from "@/components/game/rating-display"
import type { Game, GameStatus } from "@/types"
import { Calendar, Clock, MessageSquare, Star, Tag } from "lucide-react"
import Image from "next/image"

const logSchema = z.object({
  diary_date: z.string().min(1, "Date is required"),
  status: z.enum(["backlog", "playing", "completed", "paused", "dropped"]),
  minutes_played: z.number().min(0).optional(),
  note: z.string().optional(),
  rating: z.number().min(1).max(10).optional().nullable(),
  write_review: z.boolean(),
  review_body: z.string().optional(),
  contains_spoilers: z.boolean(),
})

type LogFormData = z.infer<typeof logSchema>

interface LogGameModalProps {
  game: Game
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: LogFormData) => Promise<void>
}

export function LogGameModal({
  game,
  open,
  onOpenChange,
  onSubmit,
}: LogGameModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<LogFormData>({
    resolver: zodResolver(logSchema),
    defaultValues: {
      diary_date: format(new Date(), "yyyy-MM-dd"),
      status: "playing",
      write_review: false,
      contains_spoilers: false,
    },
  })

  const status = watch("status")
  const rating = watch("rating")
  const writeReview = watch("write_review")
  const containsSpoilers = watch("contains_spoilers")

  const handleFormSubmit = async (data: LogFormData) => {
    setIsSubmitting(true)
    try {
      await onSubmit(data)
      reset()
      onOpenChange(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Log Game</DialogTitle>
          <DialogDescription>
            Add this game to your diary and track your progress.
          </DialogDescription>
        </DialogHeader>

        {/* Game Info */}
        <div className="flex gap-4 p-3 rounded-lg bg-zinc-800/50 border border-zinc-700">
          <div className="relative w-16 h-20 rounded-md overflow-hidden bg-zinc-700 shrink-0">
            <Image
              src={game.cover_url || "/images/placeholder-cover.jpg"}
              alt={game.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-white line-clamp-1">{game.title}</h3>
            {game.release_date && (
              <p className="text-sm text-zinc-400 mt-1">
                {new Date(game.release_date).getFullYear()}
              </p>
            )}
            {game.developer && (
              <p className="text-xs text-zinc-500 mt-1">{game.developer}</p>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          {/* Status */}
          <div className="space-y-2">
            <Label>Status</Label>
            <StatusButtonGroup
              value={status as GameStatus}
              onChange={(value) => setValue("status", value)}
            />
          </div>

          {/* Date and Playtime */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Date
              </Label>
              <Input type="date" {...register("diary_date")} error={errors.diary_date?.message} />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Playtime (minutes)
              </Label>
              <Input
                type="number"
                placeholder="0"
                {...register("minutes_played", { valueAsNumber: true })}
              />
            </div>
          </div>

          {/* Note */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Note (optional)
            </Label>
            <Textarea
              placeholder="Add a quick note about this session..."
              className="min-h-[80px]"
              {...register("note")}
            />
          </div>

          {/* Rating */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Rating (optional)
            </Label>
            <RatingInput
              value={rating ?? null}
              onChange={(value) => setValue("rating", value)}
            />
          </div>

          {/* Write Review Toggle */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50 border border-zinc-700">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-violet-400" />
              <div>
                <Label htmlFor="write_review" className="cursor-pointer">
                  Write a review
                </Label>
                <p className="text-xs text-zinc-500">Share your thoughts in detail</p>
              </div>
            </div>
            <Switch
              id="write_review"
              checked={writeReview}
              onCheckedChange={(checked) => setValue("write_review", checked)}
            />
          </div>

          {/* Review Body */}
          {writeReview && (
            <div className="space-y-4 animate-in slide-in-from-top-2">
              <div className="space-y-2">
                <Label>Your Review</Label>
                <Textarea
                  placeholder="What did you think of this game?"
                  className="min-h-[150px]"
                  {...register("review_body")}
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50 border border-zinc-700">
                <div>
                  <Label htmlFor="contains_spoilers" className="cursor-pointer">
                    Contains spoilers
                  </Label>
                  <p className="text-xs text-zinc-500">
                    Mark if your review reveals plot details
                  </p>
                </div>
                <Switch
                  id="contains_spoilers"
                  checked={containsSpoilers}
                  onCheckedChange={(checked) => setValue("contains_spoilers", checked)}
                />
              </div>
            </div>
          )}

          {/* Submit */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" loading={isSubmitting}>
              Save to Diary
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
