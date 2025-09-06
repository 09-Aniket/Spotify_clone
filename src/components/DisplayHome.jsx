import NavBar from "./NavBar";
import { albumsData } from "../assets/assets";
import SongItem from "./SongItem";
import AlbumItem from "./AlbumItem";
import { songsData } from "../assets/assets";

export default function DisplayHome() {
  return (
    <>
      <NavBar />
      <div className="mb-4">
        <h1 className=" my-5 font-bold text-2xl">Featured Chart</h1>
        <div className="flex overflow-auto">
          {albumsData.map((item, ind) => (
            <AlbumItem
              image={item.image}
              name={item.name}
              desc={item.desc}
              id={item.id}
              key={ind}
            />
          ))}
        </div>
      </div>

      <div className="mb-4">
        <h1 className=" my-5 font-bold text-2xl">Today's biggest hits</h1>
        <div className="flex overflow-auto">
          {songsData.map((item, ind) => (
            <SongItem
              image={item.image}
              name={item.name}
              desc={item.desc}
              id={item.id}
              key={ind}
            />
          ))}
        </div>
      </div>
    </>
  );
}
