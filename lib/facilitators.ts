import { db } from "./firebase";

export type Facilitator = {
  id?: string;
  name: string;
  bio: string;
  image?: string;
  website?: string;
  instagram?: string;
  facebook?: string;
  email?: string;
  whatsapp?: string;
};

const FOUNDING: Facilitator[] = [
  { name: "Susan Findlay", image: "/facilitators/SUSANFINALS-14.jpg", website: "https://www.susan-findlay.com", instagram: "https://www.instagram.com/iamsusanfindlay", facebook: "https://www.facebook.com/Susan_Findlay_Life_Coach",
    bio: "Susan holds deep sacred and safe space through her various online and in person offerings in East Lothian. Join her for monthly women's circles, quarterly full day retreats or deep healing and transformation groups." },
  { name: "Stephanie Harkin", image: "/facilitators/steph.jpg", instagram: "https://www.instagram.com/journeytoheka", facebook: "https://www.facebook.com/profile.php?id=61550747162238", email: "journeytoheka@outlook.com", whatsapp: "+447930676363",
    bio: "Stephanie holds cacao with blue lotus ceremonies in Bedfordshire, and monthly online events. She has spent the past 20 years travelling back and forth to Egypt and is currently studying Ancient Egyptian shamanism. She works with the Ancient Egyptian calendar, the deities and Heka (Ancient Egyptian magic). She also facilitates initiation journeys and sacred pilgrimages to Egypt." },
  { name: "Liulfr Wilde", image: "/facilitators/lilfur.jpeg", website: "https://www.feralgaze.com/", instagram: "https://www.instagram.com/feral_gaze", email: "feral.gaze@gmail.com",
    bio: "Liulfr (He/It/They) is the creator of Feral Gaze and focuses on providing queer-inclusive spaces that connect the perceptible magic of the Elements in nature to their presence within each of our bodies. Working primarily in Edinburgh, he finds great joy in bringing sacred space to areas that may seem unusual choices. Café basements to graffiti covered gig venues, as well as known wellness venues." },
];

/** The founding three, then anyone added through admin. The page still works if the database does not. */
export async function getFacilitators(): Promise<Facilitator[]> {
  try {
    const snap = await db().collection("facilitators").orderBy("name").get();
    return [...FOUNDING, ...snap.docs.map((d) => ({ ...(d.data() as Facilitator), id: d.id }))];
  } catch (error) {
    console.error("could not load added facilitators", (error as Error).message);
    return FOUNDING;
  }
}
