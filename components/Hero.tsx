import { SignUp } from "./Forms";
import { heroPicture } from "@/lib/hero";

/** Runs while the page is still being read, so the night is there from the very first frame. Without it, or for
 *  anyone who prefers less motion or arrives part-way down, the finished picture simply shows. */
const NIGHTFALL = `(function(){var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches||location.hash)return;d.classList.add("dawn");
function on(e){if(e.type==="scroll"&&scrollY<60)return;off();document.getAnimations().forEach(function(a){var t=a.effect&&a.effect.getComputedTiming();if(t&&t.iterations!==Infinity)a.updatePlaybackRate(3)})}
var k=["wheel","touchmove","keydown","focusin","scroll"];function off(){k.forEach(function(n){removeEventListener(n,on)})}
k.forEach(function(n){addEventListener(n,on,{passive:true})});setTimeout(off,3600)})()`;

export default function Hero() {
  return (
    <div className="hero">
      <script dangerouslySetInnerHTML={{ __html: NIGHTFALL }} />
      <div className="words">
        <h1>From the Heart of the Earth to Yours</h1>
        <p className="lede">Jungle Gold is an heirloom ceremonial cacao, grown by Kichwa families in the Ecuadorian Amazon. It arrives in small drops, and the people on the list hear first.</p>
        <SignUp />
      </div>
      <div
        className="source"
        role="img"
        aria-label="The Sacbe Cacao logo held in the branches of a cacao tree: the sun and a cacao pod rising between two mountains"
        dangerouslySetInnerHTML={{ __html: heroPicture() }}
      />
    </div>
  );
}
