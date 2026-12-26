import type { Metadata } from "next";
import { business } from "@/lib/business";

export const metadata: Metadata = { title: "Privacy", description: "What Sacbe Cacao keeps about you, why, and how to have it removed." };

const Email = () => <a href={`mailto:${business.email}`}>{business.email}</a>;

export default function Privacy() {
  return (
    <div className="prose">
      <h1>Privacy</h1>
      <p className="lead">We keep as little about you as we can. This page says what we hold, why we hold it, and how to have it removed.</p>
      <p>Last updated 26 December 2026.</p>

      <h2>Who we are</h2>
      <p>Sacbe Cacao is part of Of Blood &amp; Bones, and is run by {business.owner}{business.address && `, ${business.address}`}. We are responsible for the details you give us. For anything on this page, write to <Email />.</p>

      <h2>When you join the list</h2>
      <p>We keep your email address and the date you signed up. We use them to write to you about our cacao drops, and for nothing else.</p>
      <p>We do this because you asked us to. You can change your mind at any time: use the unsubscribe link in any of our emails, or write to us.</p>
      <p>Once you unsubscribe we stop writing. We keep your address only so that we do not add you again by mistake. If you would rather we deleted it altogether, tell us and we will.</p>
      <p>Our emails can show us whether they were opened and which links were followed.</p>

      <h2>When you order</h2>
      <p>You order by email, so we will have your name, your delivery address, what you ordered and the messages between us. We need these to send your cacao and to put things right if something goes wrong. The courier gets what they need to deliver it.</p>
      <p>We do not take payment on this website. When you order, our email will tell you how to pay.</p>
      <p>Tax law asks us to keep records of orders, usually for about six years. After that we delete them.</p>

      <h2>When you ask about wholesale</h2>
      <p>We keep your name, your email address and what you tell us, so that we can answer you and arrange an order. We delete enquiries two years after we last spoke, unless you have ordered from us.</p>

      <h2>When you ask to be a listed facilitator</h2>
      <p>We keep your name, your email address, where you hold space and what you tell us about yourself, so that we can read your request and reply. We only add you to the facilitators page if you agree. What appears there is public, and we will change it or take it down whenever you ask.</p>

      <h2>When you visit the site</h2>
      <p>Our pages do not set cookies. We count visits with Vercel Web Analytics, which tells us things like which pages are read, from which country and on what kind of device. It does not tell us who you are. Most content blockers will stop it.</p>
      <p>The company that hosts the site also handles your IP address, to send you the pages and keep the site safe. We rely on our own legitimate interest in running a site that works.</p>

      <h2>Who helps us</h2>
      <ul>
        <li><strong>Brevo</strong> sends our emails to the list.</li>
        <li><strong>Google Firebase</strong> stores the list and the forms you send us.</li>
        <li><strong>Vercel</strong> hosts the site and counts visits.</li>
        <li>Our <strong>email provider</strong> carries the messages between us.</li>
        <li>Our <strong>courier</strong> delivers your order.</li>
      </ul>
      <p>We never sell your details, and we do not pass them to anyone for their own marketing.</p>
      <p>Some of these companies may handle your details outside the UK, including in the United States. When that happens, your details are protected by safeguards that UK law accepts, such as standard contract terms. Write to us if you would like to know more.</p>

      <h2>Your rights</h2>
      <p><strong>You can tell us to stop using your details for marketing at any time, and we will.</strong> You can also object when we rely on our own legitimate interest.</p>
      <p>You can ask us to:</p>
      <ul>
        <li>show you what we hold and give you a copy</li>
        <li>correct it</li>
        <li>delete it</li>
        <li>limit how we use it</li>
        <li>pass it to you or someone else in a form a computer can read</li>
      </ul>
      <p>Write to <Email />. It costs nothing and we will answer within a month. We do not make automated decisions about you.</p>
      <p>In the law&rsquo;s own words, we rely on your consent for the list and the facilitators page, on our contract with you and our legal duties for orders, and on our legitimate interests for answering enquiries and running the site.</p>

      <h2>If you are unhappy with us</h2>
      <p>Write to <Email /> and put &ldquo;Privacy complaint&rdquo; in the subject. We will tell you we have it within 30 days, look into it, and let you know what we find.</p>
      <p>You can also complain to the Information Commissioner&rsquo;s Office, which looks after data protection in the UK, at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a>.</p>

      <h2>If this page changes</h2>
      <p>We will put the new version here with a new date. If the change matters to people on the list, we will write to tell you.</p>
    </div>
  );
}
