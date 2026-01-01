"use client"

import { cn } from "@/lib/utils"
import type { GameStatus } from "@/types/database"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Gamepad2,
  CheckCircle2,
  Clock,
  Pause,
  XCircle,
  List,
} from "lucide-react"

const statusConfig: Record<
  GameStatus,
  { label: string; icon: typeof Gamepad2; color: string }
> = {
  backlog: {
    label: "Backlog",
    icon: List,
    color: "text-zinc-400",
  },
  playing: {
    label: "Playing",
    icon: Gamepad2,
    color: "text-blue-400",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    color: "text-green-400",
  },
  paused: {
    label: "Paused",
    icon: Pause,
    color: "text-yellow-400",
  },
  dropped: {
    label: "Dropped",
    icon: XCircle,
    color: "text-red-400",
  },
}

interface StatusSelectProps {
  value?: GameStatus | null
  onChange: (value: GameStatus) => void
  className?: string
}

export function StatusSelect({ value, onChange, className }: StatusSelectProps) {
  const currentStatus = value ? statusConfig[value] : null
  const Icon = currentStatus?.icon

  return (
    <Select value={value || undefined} onValueChange={(v) => onChange(v as GameStatus)}>
      <SelectTrigger className={cn("w-full", className)}>
        <SelectValue placeholder="Set status">
          {currentStatus && Icon && (
            <div className="flex items-center gap-2">
              <Icon className={cn("w-4 h-4", currentStatus.color)} />
              <span>{currentStatus.label}</span>
            </div>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {(Object.entries(statusConfig) as [GameStatus, typeof statusConfig.backlog][]).map(
          ([status, config]) => {
            const StatusIcon = config.icon
            return (
              <SelectItem key={status} value={status}>
                <div className="flex items-center gap-2">
                  <StatusIcon className={cn("w-4 h-4", config.color)} />
                  <span>{config.label}</span>
                </div>
              </SelectItem>
            )
          }
        )}
      </SelectContent>
    </Select>
  )
}

interface StatusBadgeProps {
  status: GameStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge variant={status} className={cn("gap-1", className)}>
      <Icon className="w-3 h-3" />
      {config.label}
    </Badge>
  )
}

interface StatusButtonGroupProps {
  value?: GameStatus | null
  onChange: (value: GameStatus) => void
  className?: string
}

export function StatusButtonGroup({
  value,
  onChange,
  className,
}: StatusButtonGroupProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {(Object.entries(statusConfig) as [GameStatus, typeof statusConfig.backlog][]).map(
        ([status, config]) => {
          const Icon = config.icon
          const isActive = value === status

          return (
            <button
              key={status}
              type="button"
              onClick={() => onChange(status)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                isActive
                  ? "bg-zinc-700 text-white border border-zinc-600"
                  : "bg-zinc-800/50 text-zinc-400 border border-zinc-800 hover:bg-zinc-800 hover:text-white"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? config.color : "")} />
              {config.label}
            </button>
          )
        }
      )}
    </div>
  )
}
