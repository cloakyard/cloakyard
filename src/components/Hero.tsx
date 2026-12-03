import { ArrowDown, LockKeyhole } from "lucide-react";
import { productivityTools } from "../data/tools";
import { PaperMobile } from "./mobile/PaperMobile";

export function Hero() {
  return (
    <section className="hero site-frame" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="hero-note">
          <LockKeyhole size={15} aria-hidden="true" /> Private by nature. Open by choice.
        </p>
        <h1 id="home-title">
          Your work.<span>A little lighter.</span>
        </h1>
        <p className="hero-description">
          Thoughtful tools for the things you need to do. With a little more space, and a lot less
          noise.
        </p>
        <div className="hero-actions">
          <a className="air-button air-button--primary" href="#tools">
            Find your flow <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a className="air-button air-button--quiet" href="#principles">
            Our approach
          </a>
        </div>
      </div>
      <PaperMobile tools={productivityTools} />
    </section>
  );
}
