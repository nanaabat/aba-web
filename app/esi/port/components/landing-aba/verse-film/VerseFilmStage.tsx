"use client";

import { DoudClip } from "@esi/components/landing-aba/DoudClip";
import { DOUD_CLIPS } from "@esi/components/landing-aba/doud-clips";
import { FashionGridDesktop } from "@esi/components/landing-aba/fashion-collab/FashionGridDesktop";

/** Blender monitor above Your making buddy. */
export function VerseFilmStage() {
  return (
    <div className="esi-vf-stage">
      <div className="esi-fc-stage is-docked esi-vf-machine">
        <FashionGridDesktop gridReveal={1} desktopForm={1} title="Blender">
          <div className="esi-vf-screen">
            <DoudClip {...DOUD_CLIPS.thinksWithYou} play="near" />
          </div>
        </FashionGridDesktop>
      </div>
    </div>
  );
}
