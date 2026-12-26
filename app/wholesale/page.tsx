import type { Metadata } from "next";
import { Request } from "@/components/Forms";

export const metadata: Metadata = { title: "Wholesale", description: "Bulk ceremonial cacao for facilitators and wellbeing businesses in the UK." };

export default function Wholesale() {
  return (
    <div className="page w">
      <h1>Wholesale ceremonial cacao</h1>
      <p className="lede">Authentic ceremonial cacao for spiritual, health and wellbeing businesses in the UK.</p>
      <div className="tiers">
        <div><h2 style={{ margin: 0 }}>A single bag</h2><p>500g of Jungle Gold, for your daily ritual.</p></div>
        <div><h2 style={{ margin: 0 }}>Bulk, 4kg and up</h2><p>Non-branded bulk cacao in its purest form, ideal for facilitators. Discounted.</p></div>
      </div>
      <div className="ask">
        <div>
          <h2>Ask about wholesale</h2>
          <p>We believe in nurturing equal partnerships and helping one another grow together. Tell us what you need and we will reply by email.</p>
        </div>
        <Request url="/api/wholesale-enquiry" button="Send enquiry" thanks="Thank you. We have your enquiry and will reply by email.">
          <label>Your name<input name="name" required /></label>
          <label>Your email<input name="email" type="email" required /></label>
          <label>Roughly how much cacao?<input name="amount" /></label>
          <label>Anything else<textarea name="message" rows={4} /></label>
        </Request>
      </div>
    </div>
  );
}
