import React, { useState } from "react";

function Demo({ title, video, eager }) {
  const [playing, setPlaying] = useState(false);
  const poster = `/demos/${video}.webp`;
  return playing ? (
    <video tabIndex={0} ref={node => node?.focus({ preventScroll: true })} className="demo" src={`/demos/${video}.mp4`} poster={poster}
      aria-label={`${title} demo`} controls autoPlay playsInline />
  ) : (
    <button type="button" className="demo" onClick={() => setPlaying(true)}
      aria-label={`Watch demo for ${title}`}>
      <img src={poster} loading={eager ? "eager" : "lazy"} alt="" />
      <span>▶ Watch demo</span>
    </button>
  );
}

export default function ProjectCard({ title, video, languages, description, role,
  liveLink, ghlink, instagram, featured }) {
  const link = liveLink || ghlink || instagram;
  return (
    <article className={featured ? "work-feature" : "work-item"}>
      <div>
        <div className="work-stack">{languages}</div>
        <h3 className="chapter-title">{title}</h3>
        <p className="chapter-desc">{description}</p>
        {role && <p className="chapter-desc"><strong>My role</strong> {role}</p>}
        {link && (
          <a className="text-link" href={link} target="_blank" rel="noreferrer">
            {liveLink ? "Visit site" : ghlink ? "View code" : "View on Instagram"} ↗
          </a>
        )}
      </div>
      {video && <Demo title={title} video={video} eager={featured} />}
    </article>
  );
}
