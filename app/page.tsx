import Art from "@/components/Art";
import { SignUp } from "@/components/Forms";

const CHAPTERS: { id?: string; title: string; text: string; facts?: [string, string][] }[] = [
  { title: "The Chakra", text: "Jungle Gold grows in small family farms inside the rainforest, where cacao lives alongside fruit trees, timber, medicinal plants and food crops." },
  { title: "Grown with sacred intention", text: "The Kichwa peoples of the Ecuadorian Amazon are the guardians of this cacao. They work with a deep respect for the land and the wisdom passed down from their ancestors." },
  { title: "Pod to paste", text: "The pods are harvested and opened. The seeds are roasted, cracked and ground into a rich paste." },
  { id: "jungle-gold", title: "Jungle Gold", text: "The Food of the Gods. Ceremonial cacao with a story of living rainforest, family cultivation and meaningful ritual.", facts: [["From", "Napo, in the Ecuadorian Amazon"], ["Comes as", "Cacao discs, in 500g bags"]] },
  { title: "A blissful balance", text: "A harmonious blend of invigoration and grounding. Enjoy it daily as a morning ritual or in ceremony, with journaling, meditation, breath and movement." },
];

export default function Home() {
  return (
    <div className="flow">
      <svg id="river" aria-hidden="true" />
      <div className="hero w">
        <h1>From the Heart of the Earth to Yours</h1>
        <p className="lede">Jungle Gold is ceremonial cacao from the Ecuadorian Amazon. It arrives in small drops, and the people on the list hear first.</p>
        <SignUp />
        <svg className="crown" id="crown" viewBox="0 -10 1000 480" role="img" aria-label="The Sacbe Cacao logo held in the branches of a cacao tree: the sun and a cacao pod rising between two mountains" />
        <div className="foot" />
      </div>
      <section className="story w" aria-label="From pod to cup">
        {CHAPTERS.map((c) => (
          <article className="chapter" id={c.id} key={c.title}>
            <svg className="vig" viewBox="-200 -200 400 400" aria-hidden="true" />
            <div className="text">
              <h2>{c.title}</h2>
              <p>{c.text}</p>
              {c.facts && <dl>{c.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            </div>
          </article>
        ))}
      </section>
      <section className="branch right w">
        <div>
          <h2>How a drop works</h2>
          <p>Join the list. A few times a quarter we write to tell you the cacao has landed.</p>
          <p>Then order by email: a single bag, or bulk for your circle.</p>
        </div>
      </section>
      <section className="branch w">
        <div>
          <h2>For your circle</h2>
          <p>Non-branded bulk cacao in its purest form, ideal for facilitators. Orders of 4kg and up are discounted.</p>
          <a className="btn" href="/wholesale">Ask about wholesale</a>
        </div>
      </section>
      <section className="roots w" id="join">
        <div className="space" />
        <div className="card">
          <h2>Awaken your senses, embrace the journey</h2>
          <p>Join the list and be the first to know when Jungle Gold lands.</p>
          <SignUp />
        </div>
      </section>
      <Art />
    </div>
  );
}
