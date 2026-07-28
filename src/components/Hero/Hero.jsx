import { useState } from "react";
import "./Hero.css";

export default function Hero({ name, role, bio, photo }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="hero" id="minha">
      <div className="hero__frame">
        <div className="hero__ring hero__ring--outer" aria-hidden="true" />
        <div className="hero__ring hero__ring--tick hero__ring--tick-top" aria-hidden="true" />
        <div className="hero__ring hero__ring--tick hero__ring--tick-right" aria-hidden="true" />
        <div className="hero__ring hero__ring--tick hero__ring--tick-bottom" aria-hidden="true" />
        <div className="hero__ring hero__ring--tick hero__ring--tick-left" aria-hidden="true" />

        {!imgError ? (
          <img
            className="hero__photo"
            src={photo}
            alt={`Foto de ${name}`}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="hero__photo hero__photo--placeholder">
            <span></span>
            <small>troque o arquivo em /public/profile.jpg</small>
          </div>
        )}
      </div>

      <h1 className="hero__name">{name}</h1>
      {role && <p className="hero__role">{role}</p>}
      <p className="hero__bio">{bio}</p>
    </section>
  );
}
