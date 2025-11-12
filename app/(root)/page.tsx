"use client"

import PodacastCard from "../components/PodacastCard"
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const Home = () => {
  const trendingPodcast = useQuery(api.podcasts.getTrendingPodcast)
  return (
    <div className="mt-9 flex flex-col gap-9 md:overflow-hidden">
      <section className="flex flex-col gap-5">
        <h1 className="text-20 font-bold text-white-1 ">Tus Podcast</h1>
        <div className="podcast_grid">
          {trendingPodcast?.map(({ podcastDescription, _id, imageUrl, podcastTitle }) => (
            <PodacastCard key={_id} imgUrl={imageUrl!}
              description={podcastDescription}
              title={podcastTitle}
              podcastId={_id} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home