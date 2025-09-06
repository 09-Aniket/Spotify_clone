import { createContext, use, useRef, useState } from "react";
import { songsData } from "../assets/assets";
import { useEffect } from "react";

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {
  const audioRef = useRef();
  const seekbg = useRef();
  const seekbar = useRef();

  let [track, settrack] = useState(songsData[0]);
  let [player, setplayer] = useState(false);
  let [Time, setTime] = useState({
    currTime: {
      second: 0,
      min: 0,
    },
    totalTime: {
      second: 0,
      min: 0,
    },
  });

  const play = () => {
    audioRef.current.play();
    setplayer(true);
  };

  const pause = () => {
    audioRef.current.pause();
    setplayer(false);
  };

  const playWithId = async (id) => {
    await settrack(songsData[id]);
    await audioRef.current.play();
    setplayer(true);
  };

  const prevplay = async () => {
    if (track.id > 0) {
      await settrack(songsData[track.id - 1]);
      await audioRef.current.play();
      setplayer(true);
    }
  };

  const nextplay = async () => {
    if (track.id < songsData.length - 1) {
      await settrack(songsData[track.id + 1]);
      await audioRef.current.play();
      setplayer(true);
    }
  };

  const seeksong = (e) => {
    // console.log(e);
    audioRef.current.currentTime =
      (e.nativeEvent.offsetX / seekbg.current.offsetWidth) *
      audioRef.current.duration;
  };

  const contextValue = {
    audioRef,
    seekbar,
    seekbg,
    track,
    player,
    Time,
    setplayer,
    setTime,
    settrack,
    play,
    pause,
    playWithId,
    nextplay,
    prevplay,
    seeksong,
  };

  useEffect(() => {
    setTimeout(() => {
      audioRef.current.ontimeupdate = () => {
        seekbar.current.style.width =
          Math.floor(
            (audioRef.current.currentTime / audioRef.current.duration) * 100
          ) + "%";
        setTime({
          currTime: {
            second: Math.floor(audioRef.current.currentTime % 60),
            min: Math.floor(audioRef.current.currentTime / 60),
          },
          totalTime: {
            second: Math.floor(audioRef.current.duration % 60),
            min: Math.floor(audioRef.current.duration / 60),
          },
        });
      };
    }, 1000);
  });

  return (
    <PlayerContext.Provider value={contextValue}>
      {props.children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;
