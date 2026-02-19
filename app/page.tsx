import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="
      min-h-screen
      bg-gradient-to-b
      from-black
      via-gray-900
      to-gray-800
      text-white
      flex
      items-center
      justify-center
      p-8
    ">
      <div className="max-w-5xl w-full space-y-12">

        {/* HERO CARD */}
        <section className="
          rounded-3xl
          bg-white/10
          backdrop-blur-xl
          border
          border-white/20
          p-12
          md:p-16
          text-center
          space-y-8
          shadow-2xl
        ">
          {/* badge */}
          <div className="inline-block px-4 py-1 rounded-full bg-white/20 text-sm tracking-wide">
            🚀 Space Data Explorer
          </div>

          {/* title */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            SpaceX Launch Portal
          </h1>

          {/* description */}
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            Explore all SpaceX launches with real-time data via GraphQL.
            Missions, rockets, images and complete details in a modern interface.
          </p>

          {/* actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/launches">
              <Button
                size="lg"
                className="
                  text-lg
                  px-8
                  bg-white
                  text-black
                  hover:bg-gray-200
                "
              >
                Launches
              </Button>
            </Link>
          </div>
        </section>

        {/* FEATURE GRID */}
        <section className="grid md:grid-cols-3 gap-6">

          <div className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-3 backdrop-blur">
            <div className="text-2xl">📡</div>
            <h3 className="font-semibold text-lg">Real Data</h3>
            <p className="text-gray-400 text-sm">
              Direct information from the GraphQL API with up-to-date mission data.
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-3 backdrop-blur">
            <div className="text-2xl">🛰️</div>
            <h3 className="font-semibold text-lg">Missions & Rockets</h3>
            <p className="text-gray-400 text-sm">
              Full details on rockets, payloads, and launch history.
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-3 backdrop-blur">
            <div className="text-2xl">🖼️</div>
            <h3 className="font-semibold text-lg">Visual Gallery</h3>
            <p className="text-gray-400 text-sm">
              Official photographs and media from each space mission.
            </p>
          </div>

        </section>

      </div>
    </main>
  );
}
