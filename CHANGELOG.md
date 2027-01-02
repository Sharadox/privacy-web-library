# Changelog

What changed in each version of `@sharadox/privacy-web-library`, newest first.

## 0.7.4

Documentation from its JSDoc: documentation.json, llms.txt and a short README, written by documentation-generate; a shorter agent guide.

## 0.7.3

Uses the newest development builds (web-library 0.12.1-development.75 and the libraries below it), so the Luis Pires Decor sites install one copy of each.

## 0.7.2

The account system's text calls an Access's kind its type (Human, Artificial Intelligence or Application), chosen when it is created and changeable at any time (account-web-library 0.20).

## 0.7.1

The privacy policy says each Access is kept with its kind: Human when made by signing in, Artificial Intelligence or Application for a key the person creates for an artificial intelligence agent or a program's code (account library 0.19).

## 0.7.0

Account texts: Roles instead of Authorization Groups, Punishments give Roles only in their own Application, and every record notes when it was created and last changed and which Account did it.

## 0.6.0

Account texts for account model 0.9: Communications per Application and per Email, only Authentication Codes required, Application Accounts

## 0.5.1

The policy's date takes its region from internationalization-web-library's regionalTag (`pt-PT`, `en-US`).

## 0.5.0

The privacy policy's account section lists the language an Account's emails are written in (English unless another is chosen) among what it holds, and Account Settings for changing it (account-web-library 0.8).

## 0.4.0

The account model of account-web-library 0.7: Punishments (a Ban, Banimento in Portuguese) replace Penalties (punishments replaces penalties); Accesses made by signing in don't expire unless Delete this Access after 30 days is checked, each valid in one Application (signInDays removed); deletion after inactivityYears unused with warnings inactivityWarningMonths before that can be turned off; upload checks in code; the daily cleanup of files with no record and inactive Accounts; encrypted backups in a storage place of their own.

## 0.3.0

The account system follows the new account model: what an Account holds (Name, Identifier, Emails, Authentication Methods and which are Required, Authenticator Application secrets encrypted, Accesses with only a hash of each token, Authorization Groups, Applications, Notifications, disabled Communications, the Avatar as uploaded) and never keeps (birthday, activity, devices, recovery codes), the cookie that keeps up to five Accounts signed in, Sign In with an Application, Penalties that hold the Identifier and Emails after deletion, the daily cleanup and no inactivity deletion. `accounts` is now `{ signInDays, cookieDays, backupDays, penalties }` (breaking). New `botCheck` for forms checked for bots. Transfers to the United States name their safeguards and offer a copy.

## 0.2.0

The policy can describe an account system (accounts): what an account holds, how long it is kept, inactivity deletion, backups, the banned-contact ledger, and the settings that let people exercise their rights. Every heading is in Title Case ("Who We Are", "Quem Somos").

## 0.1.4

Workflows from git-hub-action-library v0.2.2: npm Trusted Publishing only

## 0.1.3

- No side effects declared (#13)

## 0.1.2

- Security policy (#7)
- Workflows from the shared source (#8)
- Workflows from the shared source (#9)
- Latest Sharadox libraries: web-library ^0.8.0 (#11)

## 0.1.1

- GDPR privacy policies in English and Portuguese (0.1.0) (#1)
- Rights requests by phone when there is no email (0.1.1) (#3)

## 0.1.0

- Start @sharadox/privacy-web-library from the Sharadox library template
