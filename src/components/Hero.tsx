import { ArrowDown } from "lucide-react";
import { productivityTools } from "../data/tools";
import { PaperMobile } from "./mobile/PaperMobile";

export function Hero() {
  return (
    <section className="hero air-hero site-frame" aria-labelledby="home-title">
      <div className="hero-copy">
        <h1 id="home-title">
          Your work.<span>A little lighter.</span>
        </h1>
        <p className="hero-description air-hero-lead">
          Edit a document, shape a résumé, or bring your photos home. Open-source apps for your
          browser and Mac.
        </p>
        <div className="hero-actions air-hero-actions">
          <a className="air-button air-button--primary" href="#tools" data-air-arrow="down">
            Explore the apps <ArrowDown size={18} aria-hidden="true" />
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
