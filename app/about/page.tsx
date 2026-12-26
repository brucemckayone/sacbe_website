import type { Metadata } from "next";
import { JoinBelow } from "@/components/Article";
import Photo from "@/components/Photo";
import cupEarth from "@/public/photos/cup-earth.jpg";
import cupHand from "@/public/photos/cup-hand.jpg";
import goldenPod from "@/public/photos/golden-pod.jpg";
import waterfall from "@/public/photos/waterfall.jpg";

export const metadata: Metadata = { title: "Our story", description: "The white road, the forest gardens of the Kichwa, and how Jungle Gold cacao comes to the UK." };

export default function About() {
  return (
    <div className="tale w">
      <h1>The road from the forest to your cup</h1>
      <p className="lead">Sacbe is a Mayan word. It means white road, or white path.</p>

      <section>
        <Photo src={goldenPod} alt="A ripe golden cacao pod hanging in the shade of the forest" />
        <div>
          <h2>As valuable as gold</h2>
          <p>The ancestors built the white roads in limestone, and cacao travelled along them across Mesoamerica. The Maya held it to be highly sacred, and as valuable as gold.</p>
          <p>The story starts further south. The oldest traces of cacao ever found are from the upper Amazon in Ecuador, in vessels more than 5,000 years old. Jungle Gold comes from that same green country.</p>
        </div>
      </section>

      <section>
        <Photo src={waterfall} alt="A waterfall dropping into a pool in green forest" />
        <div>
          <h2>A living forest</h2>
          <p>In Napo, Kichwa families tend their Chakras: small forest gardens where cacao grows among fruit trees, timber, medicinal plants and food crops. It is an old way of farming that keeps the forest standing.</p>
          <p>In 2023 the United Nations recognised the Amazonian Chakra as a farming heritage of global importance. The families who keep it are the guardians of this cacao, and they make daily prayers and offerings to the land that grows it.</p>
        </div>
      </section>

      <section>
        <Photo src={cupHand} alt="A full cup of cacao resting in dark earth, with a hand laid beside it" shape="plain" sizes="(max-width: 45rem) 90vw, 34rem" />
        <div>
          <h2>Luzura</h2>
          <p>Luzura Peralta brings Jungle Gold to the UK through Of Blood &amp; Bones, and has worked with cacao since 2017. They have learned from the ancestral traditions of the K&rsquo;iche&rsquo; and Tzotzil Maya, and guide cacao journeys in person and online.</p>
          <p><a href="https://ofbloodandbones.com/ceremonial-cacao/">Sit with Luzura at Of Blood &amp; Bones</a></p>
        </div>
      </section>

      <section>
        <Photo src={cupEarth} alt="A clay cup of cacao on the forest floor, beside a lit candle" shape="plain" sizes="(max-width: 45rem) 90vw, 34rem" />
        <div>
          <h2>Daily, or in ceremony</h2>
          <p>Make it your morning ritual, or share it in a circle. It sits well with journaling, meditation, breath and movement. Cacao ceremonies are powerful containers of community connection: a sacred space to meet yourself and others.</p>
          <p><a href="/facilitators">Find a facilitator near you</a></p>
        </div>
      </section>

      <JoinBelow />
    </div>
  );
}
