import { useRef, useState, type CSSProperties } from "react";
import { VideoPlayer, VideoSkin } from "@videojs/react/video";
import { YouTubeVideo } from "@videojs/react/media/youtube-video";
import "@videojs/react/video/skin.css";

const Player = () => {
  const [youTubeUrl, setYouTubeUrl] = useState<string>("");
  const inputRef = useRef<any>("");

  const changeYouTubeUrl = () => {
    setYouTubeUrl(inputRef.current.value);
  };

  return (
    <>
      <div className="player-container">
        <div className="actions">
          <input ref={inputRef} />
          <button onClick={changeYouTubeUrl}>Apply</button>
        </div>
        <div className="player">
          <VideoPlayer>
            <VideoSkin
              style={
                {
                  width: "100%",
                  aspectRatio: "16/9",
                  "--media-controls-before-start": "visible",
                  "--media-accent-color": "#d00606",
                } as CSSProperties
              }
            >
              <YouTubeVideo src={youTubeUrl} />
            </VideoSkin>
          </VideoPlayer>
        </div>
      </div>
    </>
  );
};

export default Player;
