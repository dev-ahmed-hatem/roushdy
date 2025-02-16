import React from "react";
import "../css/player.css";

import {
  MediaPlayer,
  MediaProvider,
  Poster,
  type MediaPlayerInstance,
} from "@vidstack/react";
import {
  DefaultAudioLayout,
  defaultLayoutIcons,
  DefaultVideoLayout,
} from "@vidstack/react/player/layouts/default";

const Player: React.FC<{ title: string; url: string }> = ({ title, url }) => {
  let player = React.useRef<MediaPlayerInstance>(null);

  return (
    <>
      <MediaPlayer
        className="player"
        title={title}
        src={url}
        crossorigin
        playsinline
        ref={player}
      >
        <MediaProvider>
          <Poster className="vds-poster" alt={title} />
        </MediaProvider>
        <DefaultAudioLayout noScrubGesture icons={defaultLayoutIcons} />
        <DefaultVideoLayout
          noScrubGesture
          icons={defaultLayoutIcons}
          // thumbnails="https://image.mux.com/VZtzUzGRv02OhRnZCxcNg49OilvolTqdnFLEqBsTwaxU/storyboard.vtt"
        />
      </MediaPlayer>
    </>
  );
};

export default Player;
