import type { Metadata } from "next";
import { Request } from "@/components/Forms";
import Photo from "@/components/Photo";
import circle from "@/public/photos/circle.jpg";
import discs from "@/public/photos/discs.jpg";

export const metadata: Metadata = { title: "Wholesale", description: "Jungle Gold ceremonial cacao in bulk, for facilitators, space holders and wellbeing businesses in the UK." };

export default function Wholesale() {
  return (
    <div className="tale w">
      <h1>Cacao for the circles you hold</h1>
      <p className="lead">Jungle Gold in bulk, for facilitators, space holders and wellbeing businesses in the UK.</p>

      <section>
        <Photo src={circle} alt="A cacao pod, two wooden cups and fresh flowers laid out on a bright cloth" shape="plain" sizes="(max-width: 45rem) 90vw, 34rem" />
        <div>
          <h2>In its purest form</h2>
          <p>Non-branded heirloom cacao from Kichwa families in the Ecuadorian Amazon. Each disc is about 25g, one cup for one person, so it is simple to plan a gathering: a kilo pours around 40 cups.</p>
          <p>Orders of 4kg and up are discounted.</p>
        </div>
      </section>

      <section>
        <Photo src={discs} alt="Three discs of Jungle Gold cacao in an open hand, beside the black Sacbe bag" shape="plain" sizes="(max-width: 45rem) 90vw, 34rem" />
        <div>
          <h2>Growing together</h2>
          <p>We believe in nurturing equal partnerships and helping one another grow. If you hold ceremony with Jungle Gold, you can also ask to join our <a href="/facilitators">facilitators page</a>, where people look for a circle near them.</p>
          <p>The cacao comes in small drops, so tell us early and we can let you know what the next one holds.</p>
        </div>
      </section>

      <div className="ask">
        <div>
          <h2>Ask about wholesale</h2>
          <p>Tell us what you need and we will reply by email.</p>
        </div>
        <Request url="/api/wholesale-enquiry" button="Send enquiry" thanks="Thank you. We have your enquiry and will reply by email.">
          <label>Your name<input name="name" required /></label>
          <label>Your email<input name="email" type="email" required /></label>
          <label>Roughly how much cacao?<input name="amount" placeholder="4kg" /></label>
          <label>Anything else<textarea name="message" rows={4} /></label>
        </Request>
      </div>
    </div>
  );
}
