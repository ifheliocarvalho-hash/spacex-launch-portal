"use client";

import { useQuery } from "@apollo/client/react";
import { LAUNCHES_ALL_QUERY } from "@/lib/queries";
import { LaunchCard } from "@/components/ui/launch-card";
import { useEffect, useState } from "react";
import {  useRef } from "react";

interface Launch {
  id: string;
  [key: string]: any;
}

interface LaunchesData {
  launches: Launch[];
}

const LIMIT = 12;

export default function LaunchesPage() {
const [hasMore, setHasMore] = useState(true);
const [loadingMore, setLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const { data, fetchMore } = useQuery<LaunchesData>(LAUNCHES_ALL_QUERY, {
    variables: { limit: LIMIT, offset: 0 },
  });

 useEffect(() => {
  if (!loadMoreRef.current || !hasMore) return;

  const observer = new IntersectionObserver(async (entries) => {
    if (entries[0].isIntersecting && data && !loadingMore) {
      setLoadingMore(true);

      const result = await fetchMore({
        variables: { offset: data.launches.length },

        updateQuery: (prev, { fetchMoreResult }) => {
          if (!fetchMoreResult) return prev;

          // 🔴 FIM DETECTADO
          if (fetchMoreResult.launches.length === 0) {
            setHasMore(false);
            return prev;
          }

          return {
            launches: [
              ...prev.launches,
              ...fetchMoreResult.launches,
            ],
          };
        },
      });

      setLoadingMore(false);
    }
  }, { rootMargin: "200px" });

  observer.observe(loadMoreRef.current);

  return () => observer.disconnect();
}, [data, fetchMore, hasMore, loadingMore]);



  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto p-8 space-y-12">
        
        {/* HERO */}
        <section className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur p-10 md:p-14 space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold">
            SpaceX Launches
          </h1>

          <p className="text-gray-400 max-w-2xl text-lg">
            Browse past SpaceX missions, rockets and launch data. 
          </p>

          <div className="flex gap-6 pt-4 text-sm text-gray-400">
            <span>🚀 Missions</span>
            <span>🛰️ Rockets</span>
            <span>📡 Space Data</span>
          </div>
        </section>

        {/* GRID */}
        {!data && (
          <div className="grid md:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-2xl bg-white/5 animate-pulse"
              />
            ))}
          </div>
        )}

        {data && (
          <section className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {data.launches.map((l: any) => (
              <div
                key={l.id}
                className="bg-white/5 border border-white/10 rounded-2xl p-3 hover:bg-white/10 transition backdrop-blur"
              >
                <LaunchCard launch={l} />
              </div>
            ))}
          </section>
        )}

        <div ref={loadMoreRef} className="h-10" />

        {/* FOOTER LOADER */}
       <div className="text-center text-gray-500 pt-8">
        {hasMore
            ? "Loading more launches…"
            : "End of the launches list"}
        </div>
      </div>
    </main>
  );
}
