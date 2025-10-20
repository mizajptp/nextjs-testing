import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div>
    <h1>Home page</h1>
    <Image src={'/pexels.jpg'} alt='Sample image' width={300} height={300} />
    </div>
  );
}
