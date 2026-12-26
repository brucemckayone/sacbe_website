import type { Metadata } from "next";
import { business } from "@/lib/business";

export const metadata: Metadata = { title: "Returns and refunds", description: "How to return Sacbe Cacao, and what we do if something is wrong with your order." };

const Email = () => <a href={`mailto:${business.email}`}>{business.email}</a>;

export default function Returns() {
  return (
    <div className="prose">
      <h1>Returns and refunds</h1>
      <p className="lead">You order from us by email, and you can sort out a return the same way. Write to <Email />.</p>

      <h2>If you change your mind</h2>
      <p>You can cancel at any time before we post your cacao, and we will refund you in full.</p>
      <p>Once it has arrived, you have 14 days to change your mind. You do not need to give a reason.</p>
      <ol>
        <li>Email us within 14 days of your parcel arriving.</li>
        <li>Post the cacao back within 14 days of telling us, with its seal unbroken. We will give you the address. You pay the postage back, and we suggest a tracked service.</li>
        <li>We refund you within 14 days of getting it back, or of you showing us you have posted it if that is sooner. You get back what you paid for the cacao and our standard delivery, the same way you paid.</li>
      </ol>
      <p>Cacao is food, so once the seal on a bag is broken we cannot take it back for a change of mind.</p>

      <h2>If something is wrong</h2>
      <p>If your cacao arrives damaged, is faulty, or is not what you ordered, tell us as soon as you can. A photo helps. This applies whether or not you have opened it.</p>
      <p>In the first 30 days you can have a full refund, including delivery. If you would rather have a replacement, we will send one if there is any left from that drop. Either way, we pay the postage.</p>
      <p>After 30 days you still have rights. Write to us and we will put it right.</p>

      <h2>Wholesale orders</h2>
      <p>The 14 days to change your mind are for people buying for themselves, not for a business. If something is wrong with a wholesale order, tell us as soon as you can and we will put it right.</p>

      <h2>A form you can use</h2>
      <p>A short email in your own words is enough. If you would like a form, copy this one:</p>
      <div className="copy">
        <p>To Sacbe Cacao, {[business.owner, business.address, business.email].filter(Boolean).join(", ")}:</p>
        <p>I hereby give notice that I cancel my contract of sale of the following goods:</p>
        <p>Ordered on / received on:</p>
        <p>Name:</p>
        <p>Address:</p>
        <p>Signature (only if you send this on paper):</p>
        <p>Date:</p>
      </div>

      <h2>Your rights in law</h2>
      <p>Nothing here takes away the rights you have by law. For free advice, visit <a href="https://www.citizensadvice.org.uk/consumer/">Citizens Advice</a>.</p>
    </div>
  );
}
