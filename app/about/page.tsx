import type { Metadata } from "next";
import { JoinBelow } from "@/components/Article";

export const metadata: Metadata = { title: "About", description: "Who Sacbe Cacao is, and how to enjoy the cacao." };

export default function About() {
  return (
    <div className="prose">
      <h1>About Sacbe Cacao</h1>
      <p>A sacbe is a white road built by the Maya. Ours runs from family farms in the Ecuadorian Amazon to your cup.</p>
      <h2>Grown with sacred intention</h2>
      <p>Jungle Gold grows in family Chakras, small and diverse farms within the rainforest, where cacao lives alongside fruit trees, timber, medicinal plants and food crops. The Kichwa peoples are its guardians.</p>
      <h2>Enjoy daily or in ceremony</h2>
      <p>Our cacao can be enjoyed as a daily morning ritual or in ceremony, and it can be paired with journaling, meditation, breath and movement. It is a powerful tool for spiritual growth and self-discovery.</p>
      <h2>Online and in-person cacao ceremonies</h2>
      <p>Cacao ceremonies are powerful containers of community connection that facilitate personal transformation. It is a sacred space for you to connect with yourself and others. <a href="/facilitators">Find a facilitator near you.</a></p>
      <JoinBelow />
    </div>
  );
}
