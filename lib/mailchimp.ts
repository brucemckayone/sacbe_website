import mailchimp from "@mailchimp/mailchimp_marketing";

/** Adds the address to the Mailchimp audience when Mailchimp is configured. Returns whether it is there. */
export async function addToMailchimp(email: string): Promise<boolean> {
  const { MAILCHIMP_API_KEY, MAILCHIMP_SERVER_PREFIX, MAILCHIMP_AUDIENCE_ID } = process.env;
  if (!MAILCHIMP_API_KEY || !MAILCHIMP_SERVER_PREFIX || !MAILCHIMP_AUDIENCE_ID) return false;
  mailchimp.setConfig({ apiKey: MAILCHIMP_API_KEY, server: MAILCHIMP_SERVER_PREFIX });
  try {
    await mailchimp.lists.addListMember(MAILCHIMP_AUDIENCE_ID, { email_address: email, status: "subscribed" });
    return true;
  } catch (error: any) {
    if (error?.response?.body?.title === "Member Exists") return true;
    console.error("mailchimp signup failed", error?.response?.body?.title ?? error?.message);
    return false;
  }
}
