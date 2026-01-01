"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, X, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface SearchInputProps {
  placeholder?: string
  className?: string
  autoFocus?: boolean
  onSearch?: (query: string) => void
  defaultValue?: string
}

export function SearchInput({
  placeholder = "Search games, users, lists...",
  className,
  autoFocus = false,
  onSearch,
  defaultValue = "",
}: SearchInputProps) {
  const [query, setQuery] = useState(defaultValue)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (!query.trim()) return

      setIsLoading(true)
      if (onSearch) {
        onSearch(query)
        setIsLoading(false)
      } else {
        router.push(`/search?q=${encodeURIComponent(query)}`)
      }
    },
    [query, onSearch, router]
  )

  const handleClear = () => {
    setQuery("")
    if (onSearch) onSearch("")
  }

  return (
    <form onSubmit={handleSearch} className={cn("relative", className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="pl-10 pr-10"
          autoFocus={autoFocus}
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <X className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
    </form>
  )
}

interface SearchFiltersProps {
  activeTab: "all" | "games" | "users" | "lists"
  onTabChange: (tab: "all" | "games" | "users" | "lists") => void
  className?: string
}

export function SearchFilters({
  activeTab,
  onTabChange,
  className,
}: SearchFiltersProps) {
  const tabs = [
    { id: "all" as const, label: "All" },
    { id: "games" as const, label: "Games" },
    { id: "users" as const, label: "Users" },
    { id: "lists" as const, label: "Lists" },
  ]

  return (
    <div className={cn("flex gap-2", className)}>
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          variant={activeTab === tab.id ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  )
}
