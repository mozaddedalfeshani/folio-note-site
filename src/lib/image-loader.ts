"use client";

type ImageLoaderInput = {
  src: string;
  width: number;
};

const smallScreenshotWidth = 900;
const largeScreenshotWidth = 1600;

export default function imageLoader({ src, width }: ImageLoaderInput) {
  if (!src.startsWith("/shots/")) return src;
  const size = width <= smallScreenshotWidth ? smallScreenshotWidth : largeScreenshotWidth;
  return src.replace(/\.webp$/, `-${size}.webp`);
}
