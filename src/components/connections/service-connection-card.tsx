"use client"

import { cn } from "@/lib/utils"
import type { ProviderAccount, Provider } from "@/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Link2,
  Unlink,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Gamepad2,
} from "lucide-react"

interface ServiceConfig {
  name: string
  icon: string
  color: string
  bgColor: string
  description: string
}

const serviceConfigs: Record<Provider, ServiceConfig> = {
  steam: {
    name: "Steam",
    icon: "🎮",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    description: "Sync your Steam library, achievements, and playtime",
  },
  xbox: {
    name: "Xbox",
    icon: "🎯",
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    description: "Connect your Xbox account to import achievements",
  },
  psn: {
    name: "PlayStation",
    icon: "🎮",
    color: "text-blue-500",
    bgColor: "bg-blue-600/10",
    description: "Import your PlayStation trophies and game history",
  },
  epic: {
    name: "Epic Games",
    icon: "🎯",
    color: "text-zinc-400",
    bgColor: "bg-zinc-500/10",
    description: "Sync your Epic Games Store library",
  },
  battlenet: {
    name: "Battle.net",
    icon: "⚔️",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    description: "Connect Blizzard games and achievements",
  },
  nintendo: {
    name: "Nintendo",
    icon: "🍄",
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    description: "Link your Nintendo account",
  },
  gog: {
    name: "GOG",
    icon: "🎮",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    description: "Sync your GOG Galaxy library",
  },
}

interface ServiceConnectionCardProps {
  provider: Provider
  connection?: ProviderAccount | null
  onConnect: () => void
  onDisconnect: () => void
  onSync?: () => void
  isSyncing?: boolean
  className?: string
}

export function ServiceConnectionCard({
  provider,
  connection,
  onConnect,
  onDisconnect,
  onSync,
  isSyncing = false,
  className,
}: ServiceConnectionCardProps) {
  const config = serviceConfigs[provider]
  const isConnected = connection?.auth_state === "connected"
  const hasError = connection?.auth_state === "error"

  return (
    <div
      className={cn(
        "p-4 rounded-xl border transition-colors",
        isConnected
          ? "bg-zinc-900/50 border-zinc-700"
          : hasError
          ? "bg-red-950/20 border-red-900/50"
          : "bg-zinc-900/30 border-zinc-800",
        className
      )}
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center text-2xl",
            config.bgColor
          )}
        >
          {config.icon}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-white">{config.name}</h3>
            {isConnected && (
              <Badge variant="success" className="text-[10px]">
                <CheckCircle className="w-3 h-3 mr-0.5" />
                Connected
              </Badge>
            )}
            {hasError && (
              <Badge variant="destructive" className="text-[10px]">
                <AlertCircle className="w-3 h-3 mr-0.5" />
                Error
              </Badge>
            )}
          </div>

          <p className="text-sm text-zinc-500 mb-3">{config.description}</p>

          {isConnected && connection && (
            <div className="flex items-center gap-4 text-xs text-zinc-400 mb-3">
              {connection.display_name && (
                <span>Linked as: {connection.display_name}</span>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2">
            {isConnected ? (
              <>
                {onSync && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={onSync}
                    disabled={isSyncing}
                  >
                    <RefreshCw
                      className={cn("w-4 h-4 mr-1", isSyncing && "animate-spin")}
                    />
                    {isSyncing ? "Syncing..." : "Sync Now"}
                  </Button>
                )}
                <Button variant="outline" size="sm" onClick={onDisconnect}>
                  <Unlink className="w-4 h-4 mr-1" />
                  Disconnect
                </Button>
              </>
            ) : (
              <Button onClick={onConnect}>
                <Link2 className="w-4 h-4 mr-1" />
                Connect {config.name}
              </Button>
            )}
          </div>
        </div>
      </div>

      {hasError && (
        <div className="mt-3 p-3 rounded-lg bg-red-950/30 border border-red-900/50">
          <p className="text-sm text-red-400">
            There was an error with your connection. Please try reconnecting.
          </p>
        </div>
      )}
    </div>
  )
}

export function ServiceConnectionCardSkeleton() {
  return (
    <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-zinc-800 animate-pulse" />
        <div className="flex-1">
          <div className="h-5 w-24 bg-zinc-800 rounded animate-pulse mb-2" />
          <div className="h-4 w-full bg-zinc-800 rounded animate-pulse mb-3" />
          <div className="h-9 w-32 bg-zinc-800 rounded animate-pulse" />
        </div>
      </div>
    </div>
  )
}
