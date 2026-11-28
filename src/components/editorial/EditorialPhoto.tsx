import Image from "next/image";
import styles from "./editorial.module.css";
export const photos = {
  elephants: {file:"Elephants_and_mt_kilimanjaro.jpg",url:"https://upload.wikimedia.org/wikipedia/commons/7/76/Elephants_and_mt_kilimanjaro.jpg",alt:"Elephants beneath Mount Kilimanjaro",author:"Amoghavarsha",license:"CC BY-SA 4.0",code:"by-sa"},
  nairobi: {file:"Skyline_of_Nairobi_city_as_seen_from_Uhuru_Park.jpg",url:"https://upload.wikimedia.org/wikipedia/commons/1/10/Skyline_of_Nairobi_city_as_seen_from_Uhuru_Park.jpg",alt:"Nairobi skyline from Uhuru Park",author:"DesiBoy101",license:"CC BY 4.0",code:"by"},
  herd: {file:"Elephants_in_Amboseli_Kenya.jpg",url:"https://upload.wikimedia.org/wikipedia/commons/f/fc/Elephants_in_Amboseli_Kenya.jpg",alt:"Elephants roaming Amboseli National Park",author:"Action4ifaw",license:"CC BY-SA 4.0",code:"by-sa"},
};
export function EditorialPhoto({name,showCaption=true}:{name:keyof typeof photos;showCaption?:boolean}) {const p=photos[name];return <figure className={styles.figure}><div className={styles.photo}><Image src={p.url} alt={p.alt} fill unoptimized sizes="100vw"/></div>{showCaption&&<figcaption><a href={`https://commons.wikimedia.org/wiki/File:${p.file}`} target="_blank" rel="noreferrer">{p.author} / Wikimedia Commons</a> · <a href={`https://creativecommons.org/licenses/${p.code}/4.0/`} target="_blank" rel="noreferrer">{p.license}</a> · cropped for display</figcaption>}</figure>}
