import type { CSSProperties } from "react";
import { VideoPlayer, VideoSkin, Video } from "@videojs/react/video";
import '@videojs/react/video/skin.css';

const Player = () => {
  return (
    <>
      <div className="container">
        <div className="actions">Import</div>
        <div className="player-container">
          <VideoPlayer>
            <VideoSkin
              style={
                {
                  width: "60%",
                  aspectRatio: "16/9",
                  "--media-controls-before-start": "visible",
                  "--media-accent-color": "#d00606",
                } as CSSProperties
              }
            >
              <Video
                src={
                  "https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4"
                }
                playsInline
              />
            </VideoSkin>
          </VideoPlayer>
        </div>
      </div>
    </>
  );
};

export default Player;
