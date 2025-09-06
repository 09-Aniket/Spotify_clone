import { useParams } from "react-router-dom";
import NavBar from "./NavBar";
import { albumsData, assets, songsData } from "../assets/assets";
import { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";

export default function DisplayAlbum() {
  const { id } = useParams();
  const albumdata = albumsData[id];

  const { playWithId } = useContext(PlayerContext);

  return (
    <>
      <NavBar />
      <div className="mt-10 flex gap-8 flex-col  md:flex-row md:items-end">
        <img className="w-48 rounded " src={albumdata.image} alt="" />
        <div className="flex flex-col">
          <p>Playlist</p>
          <h2 className="text-5xl font-bold mb-4 md:text-7xl">
            {albumdata.name}
          </h2>
          <h4>{albumdata.desc}</h4>
          <p className="mt-1">
            <img
              className="inline-block w-5 "
              src={assets.spotify_logo}
              alt=""
            />
            <b>Spotify</b>
            .1,232,432 likes,
            <b>50 Songs,</b>
            .about 2 hrs 30 min
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]">
        <p>
          <b className="mr-4">#</b>Tittle
        </p>
        <p>Album</p>
        <p className="hidden sm:block">Date Added</p>
        <img className="m-auto w-4 " src={assets.clock_icon} alt="" />
      </div>
      <hr />
      {songsData.map((item, ind) => (
        <div
          onClick={() => playWithId(item.id)}
          key={ind}
          className="grid grid-cols-3 sm:grid-cols-4 gap-2 p-2 items-center  text-[#a7a7a7] hover:bg-[#ffffff2b]"
        >
          <p className="text-white">
            <b className="mr-4 text-[#a7a7a7] ">{ind + 1}</b>
            <img className="inline w-10 m-5" src={item.image} alt="" />
            {item.name}
          </p>
          <p className="text-[15px]">{albumdata.name}</p>
          <p className=" hidden sm:block text-[15px]">5 days ago</p>
          <p className="text-[15px] text-center">{item.duration}</p>
        </div>
      ))}
    </>
  );
}
