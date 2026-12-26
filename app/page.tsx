import Art from "@/components/Art";
import { SignUp } from "@/components/Forms";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import beans from "@/public/photos/beans.jpg";
import bowl from "@/public/photos/bowl.jpg";
import circle from "@/public/photos/circle.jpg";
import cupEarth from "@/public/photos/cup-earth.jpg";
import cupHand from "@/public/photos/cup-hand.jpg";
import discs from "@/public/photos/discs.jpg";
import goldenPod from "@/public/photos/golden-pod.jpg";
import podSky from "@/public/photos/pod-sky.jpg";
import redPods from "@/public/photos/red-pods.jpg";

const Drawing = () => <svg className="vig" viewBox="-200 -200 400 400" aria-hidden="true" />;

export default function Home() {
  return (
    <div className="flow">
      <canvas id="river" aria-hidden="true" />
      <canvas id="water" aria-hidden="true" />
      <Hero />
      <div className="foot" />

      <section className="story w" aria-label="From the forest to your cup">
        <article className="chapter">
          <div className="picture small"><Photo src={podSky} alt="A golden cacao pod on the tree, against a blue sky" sizes="(max-width: 45rem) 70vw, 18rem" /></div>
          <div className="text">
            <h2>The white road</h2>
            <p className="lead">Sacbe is a Mayan word. It means white road.</p>
            <p>The ancestors laid those roads in pale limestone, and cacao travelled along them when it was as precious as gold. Ours begins in the living rainforest and ends in your hands.</p>
          </div>
        </article>

        <article className="chapter">
          <div className="picture"><Photo src={goldenPod} alt="A ripe golden cacao pod hanging in the shade of the forest" /><Drawing /></div>
          <div className="text">
            <h2>The Chakra</h2>
            <p>Jungle Gold grows in the Chakra, the family forest gardens of the Kichwa. Cacao stands in the shade of fruit trees and timber, with medicinal plants and food crops at its feet. It is never grown as a single crop.</p>
            <p>In 2023 the United Nations recognised the Amazonian Chakra of Napo as a farming heritage of global importance.</p>
          </div>
        </article>

        <article className="chapter">
          <div className="picture"><Photo src={redPods} alt="Two deep red cacao pods growing from a mossy branch" /><Drawing /></div>
          <div className="text">
            <h2>Grown with sacred intention</h2>
            <p>The Kichwa peoples are the guardians of this cacao. They make daily prayers and offerings to the land, and ask it for a good harvest.</p>
            <p>The oldest traces of cacao ever found are from Ecuador&rsquo;s upper Amazon, in vessels more than 5,000 years old. As far as anyone knows, this is where people first drank it.</p>
          </div>
        </article>

        <article className="chapter">
          <div className="picture"><Photo src={beans} alt="Two hands holding cacao beans above a long bed of them" /><Drawing /></div>
          <div className="text">
            <h2>Pod to paste</h2>
            <p>The pods are harvested and opened for their seeds. The seeds are fermented with great care, because this is where the flavour wakes. Then they are roasted, cracked and ground into a thick, dark paste.</p>
            <p>The paste is set into rough round discs, and that is how it comes to you.</p>
          </div>
        </article>

        <article className="chapter product" id="jungle-gold">
          <div className="picture"><Photo src={discs} alt="Three discs of Jungle Gold cacao in an open hand, beside the black Sacbe bag" shape="plain" sizes="(max-width: 45rem) 80vw, 28rem" /><Drawing /></div>
          <div className="text">
            <h2>Jungle Gold</h2>
            <p>Theobroma, the botanists named it: food of the gods. This one is Arriba Nacional, an heirloom cacao of Ecuador, dark and full-bodied.</p>
            <dl>
              <div><dt>From</dt><dd>Napo, in the Ecuadorian Amazon</dd></div>
              <div><dt>Tastes of</dt><dd>Passionfruit, banana, pineapple, cinnamon. It changes with the batch</dd></div>
              <div><dt>Each disc</dt><dd>About 25g, enough for one cup</dd></div>
              <div><dt>Each bag</dt><dd>500g, around 20 cups</dd></div>
            </dl>
            <a className="btn" href="#join">Tell me about the next drop</a>
          </div>
        </article>

        <article className="chapter">
          <div className="picture"><Photo src={bowl} alt="Two tattooed hands holding out a clay bowl of frothy cacao" focus="50% 78%" /><Drawing /></div>
          <div className="text">
            <h2>One disc, one cup</h2>
            <p>A harmonious blend of invigoration and grounding. Enjoy it daily as a morning ritual or in ceremony.</p>
            <ol className="steps">
              <li>Chop one disc.</li>
              <li>Heat 150 to 200ml of water or coconut milk until just under boiling.</li>
              <li>Blend until smooth and bubbly. Add honey, agave or coconut sugar if you like it sweet, and cinnamon, cardamom or chilli for warmth.</li>
              <li>Pour it into a cup you love. Drink slowly, with intention and gratitude.</li>
            </ol>
            <p className="note">Cacao is naturally high in theobromine, a stimulant. If you are sensitive, begin with three quarters of a disc. If you are pregnant, have a heart condition or take medication, ask your doctor first.</p>
          </div>
        </article>
      </section>

      <section className="branch pair w" aria-label="What people say about Jungle Gold">
        <div>
          <blockquote>&ldquo;The flavours are so rich and complex. &hellip; The layers really make you pause rather than being mindless drinking it.&rdquo;</blockquote>
          <p>A Jungle Gold customer</p>
        </div>
        <div>
          <blockquote>&ldquo;She carries a dark, full-bodied depth and beautiful taste that I can&rsquo;t compare to any other Cacao I&rsquo;ve sat with. &hellip; it isn&rsquo;t always available and somehow that makes it even more special!&rdquo;</blockquote>
          <p>Katrino Reid</p>
        </div>
      </section>

      <section className="branch right w">
        <Photo src={cupEarth} alt="A clay cup of cacao on the forest floor, beside a lit candle" shape="plain" sizes="(max-width: 45rem) 80vw, 30rem" />
        <div>
          <h2>How a drop works</h2>
          <ol className="steps">
            <li><strong>Join the list.</strong> Leave your email. That is the whole sign up.</li>
            <li><strong>The cacao lands.</strong> A few times a quarter we write to tell you it is here.</li>
            <li><strong>Order by email.</strong> Ask for a single bag, or bulk for your circle. Each drop is small, and when it is gone we wait for the next.</li>
          </ol>
        </div>
      </section>

      <section className="branch w">
        <Photo src={circle} alt="A cacao pod, two wooden cups and fresh flowers laid out on a bright cloth" shape="plain" sizes="(max-width: 45rem) 80vw, 30rem" />
        <div>
          <h2>For your circle</h2>
          <p>Do you hold ceremony for others? Take Jungle Gold in bulk: non-branded cacao in its purest form, ideal for facilitators. Orders of 4kg and up are discounted.</p>
          <a className="btn" href="/wholesale">Ask about wholesale</a>
        </div>
      </section>

      <section className="branch right w">
        <Photo src={cupHand} alt="A full cup of cacao resting in dark earth, with a hand laid beside it" shape="plain" sizes="(max-width: 45rem) 80vw, 30rem" />
        <div>
          <h2>Carried here by Luzura</h2>
          <p>Luzura Peralta brings Jungle Gold to the UK through Of Blood &amp; Bones. They have worked with cacao, and with the K&rsquo;iche&rsquo; and Tzotzil Maya traditions that honour it, since 2017.</p>
          <a className="btn" href="/about">Read our story</a>
        </div>
      </section>

      <section className="roots w" id="join">
        <h2>Awaken your senses, embrace the journey</h2>
        <p>Join the list and be the first to know when Jungle Gold lands.</p>
        <SignUp />
        <div className="soil" />
      </section>
      <Art />
    </div>
  );
}
