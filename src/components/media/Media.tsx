"use client";

import Image from "next/image";
import { forwardRef } from "react";
import type { MediaSlot } from "@/content/media";
import { Plate } from "./plates";

type Props = {
  slot: MediaSlot;
  className?: string;
  /** Load eagerly (above the fold). */
  priority?: boolean;
  /** Autoplay looping background video if one is provided. */
  autoPlayVideo?: boolean;
  sizes?: string;
};

/**
 * Renders a media slot: video → image → temporary generative plate.
 * Always decorative-safe: exposes `alt` via role="img" when no <img>/<video>.
 */
export const Media = forwardRef<HTMLDivElement, Props>(function Media(
  { slot, className = "", priority = false, autoPlayVideo = false, sizes = "100vw" },
  ref,
) {
  const { video, image, alt, plate } = slot;
  // Default to `relative` so `fill` images have a positioned parent, but never
  // alongside a caller-supplied position: two position utilities conflict and
  // the wrapper can collapse to zero height.
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className);
  const wrapperClass = `${positioned ? "" : "relative "}overflow-hidden ${className}`;

  if (video && (video.mp4 || video.webm || video.mobileWebm || video.mobileMp4)) {
    return (
      <div ref={ref} className={wrapperClass}>
        <video
          className="grade absolute inset-0 h-full w-full object-cover"
          poster={image}
          muted
          playsInline
          loop={autoPlayVideo}
          autoPlay={autoPlayVideo}
          preload={priority ? "auto" : "none"}
          aria-label={alt}
        >
          {video.mobileWebm ? <source src={video.mobileWebm} type="video/webm" media="(max-width: 767px)" /> : null}
          {video.mobileMp4 ? <source src={video.mobileMp4} type="video/mp4" media="(max-width: 767px)" /> : null}
          {video.webm ? <source src={video.webm} type="video/webm" /> : null}
          {video.mp4 ? <source src={video.mp4} type="video/mp4" /> : null}
        </video>
      </div>
    );
  }

  if (image) {
    return (
      <div ref={ref} className={wrapperClass}>
        <Image
          src={image}
          alt={alt}
          fill
          preload={priority}
          sizes={sizes}
          className="grade object-cover"
        />
      </div>
    );
  }

  return (
    <div ref={ref} role="img" aria-label={alt} data-placeholder-media={plate} className={wrapperClass}>
      <div className="absolute inset-0">
        <Plate id={plate} />
      </div>
    </div>
  );
});
