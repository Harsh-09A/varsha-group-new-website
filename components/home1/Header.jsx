import React from "react";
import { getImageProps } from "next/image";
import slides from "../../data/home1/header-slider";

// Desktop (landscape) and mobile (portrait) banners are served through a
// <picture> element, so the browser downloads only the one that fits the
// screen. getImageProps keeps Next.js image optimisation (resized webp/avif).
function SlideImage({ slide, priority }) {
  const common = { alt: slide.alt, fill: true, sizes: "100vw", priority };

  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, src: slide.src });

  const {
    props: { srcSet: mobileSet, ...imgProps },
  } = getImageProps({ ...common, src: slide.mobileSrc || slide.src });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopSet} />
      <source media="(max-width: 767px)" srcSet={mobileSet} />
      <img {...imgProps} className="img-cover" />
    </picture>
  );
}

function Header() {
  return (
    <header className="tc-header-style1">
      <div className="header-slider">
        <div className="swiper-wrapper">
          {slides.map((slide, i) => (
            <div className="swiper-slide" key={slide.src}>
              <div className="slider-card">
                <div className="img">
                  <SlideImage slide={slide} priority={i === 0} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="slider-controls">
          <div className="swiper-button-prev"></div>
          <div className="swiper-button-next"></div>
        </div>
        <div className="swiper-pagination"></div>
      </div>
    </header>
  );
}

export default Header;
