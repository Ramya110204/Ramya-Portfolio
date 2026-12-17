"use client";

import Image from "next/image";
import { useState } from "react";

export function ProfilePhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="portrait-wrap">
      <div className="portrait-backdrop" aria-hidden="true" />
      <div className="portrait-frame">
        {!failed ? (
          <Image
            src="/profile.jpg"
            alt="Ramya Arjunan"
            fill
            priority
            sizes="(max-width: 800px) 80vw, 360px"
            className="portrait"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="portrait-fallback">
            <span>RA</span>
            <small>Add profile.jpg in public/</small>
          </div>
        )}
      </div>
    </div>
  );
}
