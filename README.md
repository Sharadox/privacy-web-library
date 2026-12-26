# @sharadox/privacy-web-library

GDPR (RGPD) privacy policies for websites, in English and Portuguese. Each policy is written from what the site really collects, so it says exactly that and nothing more.

It covers:

- who is responsible for the data (name, NIPC, address, contacts)
- what is collected and why, with the legal basis: the contact form, the host's technical records, what is remembered on the device, and Google Maps when allowed
- who receives the data, and where, including transfers outside the European Union
- how long it is kept
- the visitor's rights, how to use them, and where to complain (Portugal's CNPD by default)

## Install

```sh
pnpm add @sharadox/privacy-web-library
```

## Use

```tsx
import { privacyPolicy } from "@sharadox/privacy-web-library/privacy-policy";
import { PrivacyPolicyView } from "@sharadox/privacy-web-library/privacy-policy-view";

const policy = privacyPolicy(
  {
    controller: { name: "Example", legalName: "Example, Lda.", taxNumber: "PT500000000", address: "Rua A 1, 8000-000 Faro", email: "hi@example.com", website: "https://example.com" },
    updated: "2026-11-12",
    contactForm: { fields: [{ en: "name", pt: "nome" }, { en: "email", pt: "email" }] },
    remembered: [{ en: "your language", pt: "o seu idioma" }],
    recipients: [{ name: "Vercel", purpose: { en: "hosts the site", pt: "aloja o site" }, location: { en: "United States", pt: "Estados Unidos" } }],
  },
  "pt",
);

<h1>{policy.title}</h1>
<PrivacyPolicyView policy={policy} className={styles.policy} />
```

## API

| Import                  | Export                                                                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `…/privacy-policy`      | `privacyPolicy(options, locale)` → `{ title, updated, sections: [{ title, paragraphs, items? }] }`; types in `…/privacy-policy/type` |
| `…/privacy-policy-view` | `<PrivacyPolicyView policy className? />`: the date, then each part as `section > h2, p, ul`, unstyled                               |

**Options:**

- **`controller`:** `name`, `legalName?`, `taxNumber?`, `address`, `email?`, `phone?` (at least one of the two), `website`.
- **`updated`:** the date the policy last changed.
- **`contactForm?`:** `{ fields, retentionMonths? = 24 }`.
- **`botCheck?`:** true when the forms are checked for bots (Vercel BotID) before anything is sent: the browser signals checked, on legitimate interest.
- **`accounts?`:** `{ cookieDays, backupDays, inactivityYears, inactivityWarningMonths, punishments }`, for an account system on the Sharadox account model (`@sharadox/account-web-library` 0.20): what an Account holds (Name, Identifier, Emails, Authentication Methods and which are Required, Authenticator Application secrets encrypted, Accesses with their type (Human, Artificial Intelligence or Application, chosen at creation and changeable) and only a hash of each token, Roles in each Application, Applications, Application Accounts, Communications, the Communications turned off (per Application and per Email), the language its emails are written in, English by default, the day it was last used, the Avatar as uploaded; every record notes when it was created and last changed and which Account did it) and what it never keeps (birthday, a history of activity, devices, recovery codes); the upload checks in the site's own code (type from the content, size, dimensions, full decoding, polyglots and SVGs with scripts refused, no outside scanner); Authentication Codes and rate limits; the cookie that keeps up to five Accounts signed in (`cookieDays` at most), with Accesses that never expire unless "Delete this Access after 30 days" is checked at Sign In, each valid in one Application; Sign In with an Application; deletion after `inactivityYears` unused, with email warnings `inactivityWarningMonths` before that can be turned off (Account Settings, the warning's link, the mail app's one-click unsubscribe); with `punishments`, the Identifier and Emails a Punishment (Roles in that Application only, such as a Ban) keeps after the Account is deleted, until the daily cleanup removes them when it ends; retention (until deleted or inactive, the daily cleanup of expired codes and Accesses, ended Punishments, unheld Identifiers and Emails, files with no record and inactive Accounts, encrypted backups kept `backupDays` in a storage place of their own); and Account Settings for correcting, downloading and deleting.
- **`remembered?`:** what the site keeps on the device.
- **`consentRecord?`:** true when a cookie panel records choices.
- **`maps?`:** true when Google Maps loads with consent.
- **`recipients`:** `[{ name, purpose, location }]`.
- **`authority?`:** where to complain; the CNPD by default.

The wording is a careful default, not legal advice. Have a lawyer review it for each business.

## Develop

`pnpm verify` runs formatting, lint, type-check, tests with 100% coverage and the build. Branches follow `<feature>.development` → `development` → `index`, and releases are `v<version>` tags on `index`.

## License

Licença de Código Aberto Sharadox (Sharadox Open Source License), versão 0.3.0. See [LICENSE.md](LICENSE.md): the [Portuguese text](source/license/portuguese.md) is the binding one, the [English translation](source/license/english.md) is for convenience.
