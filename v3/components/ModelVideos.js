import SectionHeading from '@/components/SectionHeading';

export default function ModelVideos({ name, videos = [] }) {
  if (!videos.length) return null;
  return (
    <section className="bg-[#f0eee8] py-20 md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20 lg:px-16">
        <SectionHeading
          eyebrow={`${name} / On film`}
          title={<>See it<br />in motion.</>}
          description={`A closer look at ${name}: the cabin, the glass and the way it moves between floors.`}
        />
        <div className={`grid gap-4 ${videos.length > 1 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'mx-auto w-full max-w-[340px] lg:mx-0 lg:justify-self-end'}`}>
          {videos.map((video) => (
            <figure key={video.src} className="mx-auto w-full max-w-[280px]">
              <div className="overflow-hidden rounded-[1.5rem] border border-[#dfdbd2] bg-[#252620] shadow-card">
                <video
                  className="block aspect-[3/4] w-full bg-[#252620] object-cover"
                  src={video.src}
                  poster={video.poster}
                  controls
                  playsInline
                  preload="none"
                  aria-label={video.title}
                >
                  Your browser does not support embedded video. <a href={video.src}>Watch the video</a>.
                </video>
              </div>
              <figcaption className="mt-2 text-[9px] uppercase tracking-[0.12em] text-muted">{video.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
