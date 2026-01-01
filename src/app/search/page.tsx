import { Suspense } from "react"
import { Container } from "@/components/layout/container"
import { Search } from "lucide-react"
import { SearchContent } from "./search-content"

export const metadata = {
  title: "Search",
  description: "Search for games, users, and lists on Playlog",
}

function SearchLoading() {
  return (
    <div className="min-h-screen py-8">
      <Container size="lg">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-4">
            <Search className="w-8 h-8 text-violet-400" />
            Search
          </h1>
          <div className="h-10 max-w-xl bg-zinc-800 rounded-md animate-pulse" />
        </div>
        <div className="text-center py-12">
          <Search className="w-16 h-16 text-zinc-700 mx-auto mb-4 animate-pulse" />
          <div className="h-6 w-48 bg-zinc-800 rounded mx-auto mb-2 animate-pulse" />
          <div className="h-4 w-64 bg-zinc-800 rounded mx-auto animate-pulse" />
        </div>
      </Container>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchLoading />}>
      <SearchContent />
    </Suspense>
  )
}
