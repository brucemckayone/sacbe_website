# Sacbe Cacao

Next.js 16, React 19, TypeScript 7, deployed on Vercel. Node 24.

    yarn install
    yarn dev        # run locally
    yarn typecheck && yarn lint && yarn build

## Settings (Vercel environment variables)

| Name | What it does |
|---|---|
| FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY | The database: sign-ups, enquiries, facilitators, recipes, articles |
| ADMIN_PASSWORD | Opens /admin (any user name). Unset means admin is closed |
| SMTP_HOST, NO_REPLY_PASSWORD | Email notice of new enquiries |
| NOTIFY_EMAIL | Optional. Where those notices go |
| MAILCHIMP_API_KEY, MAILCHIMP_SERVER_PREFIX, MAILCHIMP_AUDIENCE_ID | Optional. Copies sign-ups into Mailchimp |

Sign-ups are always saved to the `mailing_list` collection and listed on /admin.

The `typescript` package is the 6 API for the lint tools; `tsc` itself is TypeScript 7.
