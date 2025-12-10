import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NavBar from "./sections/NavBar";
import Hero from "./sections/Hero";
import Jason from "./sections/Jason";
import FirstVideo from "./sections/FirstVideo";
import SecondVideo from "./sections/SecondVideo";
import Lucia from "./sections/Lucia";
import PostCard from "./sections/PostCard";
import Final from "./sections/Final";
import Outro from "./sections/Outro";
gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <main>
      <NavBar />
      <Hero />

      <FirstVideo />
      <Jason />

      <SecondVideo />
     <Lucia />

       <PostCard />
       <Final/>
       <Outro/>
    </main>
  );
}

export default App;
