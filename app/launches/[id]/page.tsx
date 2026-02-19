import Image from "next/image";
import { makeApolloClient } from "@/lib/apollo-client";
import { LAUNCH_DETAILS_QUERY } from "@/lib/queries";

type LaunchDetailsResponse = {
  launch: {
    id: string;
    mission_name: string;
    details: string;
    rocket: {
      rocket_name: string;
    };
    links: {
      wikipedia?: string;
      video_link?: string;
      flickr_images?: string[];
    };
  };
};

export default async function LaunchGallery({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const client = makeApolloClient();

  const result = await client.query<LaunchDetailsResponse>({
    query: LAUNCH_DETAILS_QUERY,
    variables: { id },
  });

  if (!result.data) {
    throw new Error("Failed to fetch launch gallery");
  }

  const launch = result.data.launch;

  return (
    <main className="min-h-screen p-8 bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* HERO SECTION */}
        <section className="relative rounded-3xl overflow-hidden">
          {launch.links.flickr_images?.[0] && (
            <Image
              src={launch.links.flickr_images[0]}
              alt={launch.mission_name}
              fill
              className="object-cover opacity-30"
              priority
            />
          )}
          <div className="relative p-12 md:p-16 space-y-6 bg-black/50 backdrop-blur-md rounded-3xl">
            <h1 className="text-5xl md:text-6xl font-bold">{launch.mission_name}</h1>
            <p className="text-lg text-gray-300 max-w-3xl">{launch.details || 'No description available.'}</p>
            <p className="text-xl">🚀 {launch.rocket.rocket_name}</p>
          </div>
        </section>

        {/* FULL GALLERY */}
        {Array.isArray(launch.links.flickr_images) && launch.links.flickr_images.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-3xl font-semibold">Mission Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {launch.links.flickr_images.map((img: string) => (
                <div key={img} className="relative h-64 md:h-80 rounded-3xl overflow-hidden group">
                  <Image
                    src={img}
                    alt="launch image"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* LINKS */}
        <section className="grid md:grid-cols-2 gap-6">
          {launch.links.wikipedia && (
            <a href={launch.links.wikipedia} target="_blank" className="p-6 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition">
              <h3 className="font-semibold text-xl mb-2">Wikipedia</h3>
              <p className="text-gray-400">Read full mission documentation</p>
            </a>
          )}

          {launch.links.video_link && (
            <a href={launch.links.video_link} target="_blank" className="p-6 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition">
              <h3 className="font-semibold text-xl mb-2">Launch Video</h3>
              <p className="text-gray-400">Watch the official launch footage</p>
            </a>
          )}
        </section>
      </div>
    </main>
  );
}