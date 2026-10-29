import React from "react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="brand" aria-label="PixelCraft home">
      <span className="brand-mark">p<span>.</span></span>
      <span className="brand-name">pixelcraft<span>®</span></span>
    </Link>
  );
}
