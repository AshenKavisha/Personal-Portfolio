
import { Film, PlayCircle, ExternalLink } from "lucide-react";

export const ProjectVideo = ({ video }) => {
  if (!video?.src) return null;

  return (
    <section className="mt-12">
      {/* Section Heading */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-primary/10">
          <Film className="w-6 h-6 text-primary" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Project Video Demo
          </h2>
          <p className="text-sm text-muted-foreground">
            See the project in action
          </p>
        </div>
      </div>

      {/* Video Card */}
      <div className="glass rounded-2xl overflow-hidden border border-border">

        {/* Video Player */}
        <div className="aspect-video bg-black">
          <video
            className="w-full h-full object-contain"
            controls
            playsInline
            preload="none"
            poster={video.poster}
            aria-label={video.title}
          >
            <source
              src={video.src}
              type={video.type || "video/mp4"}
            />

            Your browser does not support video playback.
          </video>
        </div>

        {/* Video Information */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <PlayCircle className="w-5 h-5 text-primary" />

            <h3 className="text-lg font-semibold text-foreground">
              {video.title}
            </h3>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            {video.description}
          </p>

          <a
            href={video.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 text-sm text-primary hover:underline"
          >
            Watch in new tab
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
