import { YOUTUBE_CHANNEL, youTubeId } from "@/lib/format";

export default function VideoEmbed({ url, title }: { url?: string | null; title: string }) {
  const id = youTubeId(url);
  if (!id) {
    return (
      <div className="video soon">
        <div className="frame">
          <div>
            <img src="/logo.png" alt="" />
            <p>O vídeo desta receita chega em breve ao canal.</p>
            <a className="btn small" href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">
              Subscrever no YouTube
            </a>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="video">
      <div className="frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={`Vídeo: ${title}`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
