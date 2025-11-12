"use client"

import EmptyState from "@/app/components/EmptyState"
import PodacastCard from "@/app/components/PodacastCard"
import ProfileCard from "@/app/components/ProfileCard"
import SpinnerLoader from "@/app/components/SpinnerLoader"
import { api } from "@/convex/_generated/api"
import { useQuery } from "convex/react"

const Profile = ({ params: { perfilId } }: { params: { perfilId: string } }) => {
  const user = useQuery(api.users.getUserById, { clerkId: perfilId })

  const podcastsData = useQuery(api.podcasts.getPodcastByAuthorId, {
    authorId: perfilId
  })

  if (!user && !podcastsData) return <SpinnerLoader />
  return (
    <section className="mt-9 flex flex-col">
      <h1 className="text-20 font-bold text-white-1 max-md:text-center">
        Perfil del creador del podcast
      </h1>
      <div className="mt-6 flex flex-col gap-6 max-md:items-center md:flex-row">
        <ProfileCard
          podcastData={podcastsData!}
          imageUrl={user?.imageUrl!}
          userFirstName={user?.name!}
        />
      </div>
      <section className="mt-9 flex flex-col gap-5">
        <h1 className="text-20 font-bold text-white-1">All Podcasts</h1>
        {podcastsData && podcastsData.podcasts.length > 0 ? (
          <div className="podcast_grid">
            {podcastsData?.podcasts
              ?.slice(0, 4)
              .map((podcast) => (
                <PodacastCard
                  key={podcast._id}
                  imgUrl={podcast.imageUrl!}
                  title={podcast.podcastTitle!}
                  description={podcast.podcastDescription}
                  podcastId={podcast._id}
                />
              ))}
          </div>
        ) : (
          <EmptyState
            title="No has creado Podcast todavia"
            buttonLink="/create-podcast"
          />
        )}
      </section>
    </section>
  )
}

export default Profile