import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function LaunchCard({ launch }: any) {
  const img = launch.links?.flickr_images?.[0];

  return (
    <Link href={`/launches/${launch.id}`} className="group">
      <Card
        className="
          overflow-hidden
          p-0
          bg-white/10
          backdrop-blur-xl
          border-white/20
          hover:bg-white/15
          transition
          hover:-translate-y-1
          hover:shadow-2xl
        "
      >
        {/* IMAGE */}
        <div className="relative h-48 w-full overflow-hidden">
          {img ? (
            <Image
              src={img}
              alt={launch.mission_name}
              fill
              className="
                object-cover
                group-hover:scale-110
                transition-transform
                duration-500
              "
            />
          ) : (
            // <div className="h-full w-full bg-gradient-to-br from-gray-800 to-gray-700" />
            launch.rocket.rocket_name == "Falcon 9"?(<Image
              src="/Falcon_9.jpg"
              alt="placeholder"
              fill
              className="
                object-cover
                group-hover:scale-110
                transition-transform
                duration-500
              "
            />):(launch.rocket.rocket_name == "Falcon 1"?<Image
              src="/Falcon_1.jpg"
              alt="placeholder"
              fill
              className="
                object-cover
                group-hover:scale-110
                transition-transform
                duration-500
              "
            />:<div className="h-full w-full bg-gradient-to-br from-gray-800 to-gray-700" />))}

          {/* OVERLAY FOR CONTRAST */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          {/* BADGE */}
          <div className="absolute top-3 left-3">
            <Badge className="bg-black/70 text-white border-white/30 backdrop-blur">
              🚀 Launch
            </Badge>
          </div>
        </div>

        {/* HEADER */}
        <CardHeader className="pb-2">
          <CardTitle className="text-lg text-white font-bold leading-tight">
            {launch.mission_name}
          </CardTitle>

          <CardDescription className="text-gray-300 text-sm">
            {new Date(
              launch.launch_date_local
            ).toLocaleDateString()}
          </CardDescription>
        </CardHeader>

        {/* CONTENT */}
        <CardContent className="pt-0">
          <Badge className="bg-white/20 text-white border border-white/30">
            {launch.rocket.rocket_name}
          </Badge>
        </CardContent>

        {/* FOOTER */}
        <CardFooter className="text-sm text-gray-200 font-medium pb-8">
          View mission details →
        </CardFooter>
      </Card>
    </Link>
  );
}
