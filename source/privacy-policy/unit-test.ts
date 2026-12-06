import { describe, expect, test } from "vitest";
import { privacyPolicy } from "@sharadox/privacy-web-library/privacy-policy";
import type { PrivacyOptions } from "@sharadox/privacy-web-library/privacy-policy/type";

const full: PrivacyOptions = {
  controller: {
    name: "Example",
    legalName: "Example, Lda.",
    taxNumber: "PT500000000",
    address: "Rua A 1, 8000-000 Faro",
    email: "hi@example.com",
    phone: "+351 900 000 000",
    website: "https://example.com",
  },
  updated: "2026-11-12",
  contactForm: {
    fields: [
      { en: "name", pt: "nome" },
      { en: "email", pt: "email" },
      { en: "message", pt: "mensagem" },
    ],
    retentionMonths: 12,
  },
  remembered: [{ en: "your language", pt: "o seu idioma" }],
  consentRecord: true,
  maps: true,
  recipients: [
    {
      name: "Vercel",
      purpose: { en: "hosts the site", pt: "aloja o site" },
      location: { en: "United States", pt: "Estados Unidos" },
    },
  ],
};
const text = (policy: ReturnType<typeof privacyPolicy>) =>
  policy.sections
    .map((section) => [section.title, ...section.paragraphs, ...(section.items ?? [])].join("\n"))
    .join("\n");

describe("privacyPolicy", () => {
  test("says exactly what a site with a form, preferences and a map collects, in English", () => {
    const policy = privacyPolicy(full, "en");
    expect(policy.title).toBe("Privacy Policy");
    expect(policy.updated).toBe("Last updated: November 12, 2026");
    const all = text(policy);
    expect(all).toContain("Example, Lda. (NIPC PT500000000), Rua A 1, 8000-000 Faro, is responsible");
    expect(all).toContain("You can reach us at hi@example.com and +351 900 000 000.");
    expect(all).toContain("(name, email and message)");
    expect(all).toContain("The site keeps your language and your cookie choices on your device");
    expect(all).toContain("Only if you allow map cookies");
    expect(all).toContain("Vercel: hosts the site (United States)");
    expect(all).toContain("Messages are kept for 12 months");
    expect(all).toContain("Comissão Nacional de Proteção de Dados (CNPD) (https://www.cnpd.pt)");
    expect(policy.sections.find((section) => section.title === "Your Rights")!.items).toHaveLength(7);
  });

  test("leaves out what a site does not do, in Portuguese", () => {
    const policy = privacyPolicy(
      {
        controller: { name: "Café", address: "Faro", email: "cafe@example.com", website: "https://cafe.pt" },
        updated: "2026-01-05",
        recipients: [],
        authority: { name: "Autoridade", url: "https://example.org" },
      },
      "pt",
    );
    expect(policy.title).toBe("Política de Privacidade");
    expect(policy.updated).toBe("Última atualização: 5 de janeiro de 2026");
    const all = text(policy);
    expect(all).toContain("Café, Faro, é responsável");
    expect(all).toContain("Pode contactar-nos por cafe@example.com.");
    expect(all).not.toContain("formulário");
    expect(all).not.toContain("no seu dispositivo, para");
    expect(all).not.toContain("Google Maps");
    expect(all).not.toContain("meses após");
    expect(all).toContain("à Autoridade (https://example.org)");
  });

  test("keeps messages two years by default, and joins two items without a comma", () => {
    const policy = privacyPolicy(
      {
        ...full,
        contactForm: {
          fields: [
            { en: "name", pt: "nome" },
            { en: "phone", pt: "telefone" },
          ],
        },
        remembered: [],
        consentRecord: false,
      },
      "pt",
    );
    const all = text(policy);
    expect(all).toContain("(nome e telefone)");
    expect(all).toContain("durante 24 meses");
    expect(all).not.toContain("as suas escolhas de cookies");
  });
});

test("writes every part in Portuguese, and a bare site in English", () => {
  const portuguese = text(privacyPolicy(full, "pt"));
  expect(portuguese).toContain("(NIPC PT500000000)");
  expect(portuguese).toContain("(nome, email e mensagem)");
  expect(portuguese).toContain("O site guarda o seu idioma e as suas escolhas de cookies no seu dispositivo");
  expect(portuguese).toContain("Só se permitir os cookies de mapas");
  expect(portuguese).toContain("durante 12 meses");
  const english = text(
    privacyPolicy(
      {
        controller: { name: "Café", address: "Faro", email: "cafe@example.com", website: "https://cafe.pt" },
        updated: "2026-01-05",
        consentRecord: true,
        recipients: [],
      },
      "en",
    ),
  );
  expect(english).toContain("Café, Faro, is responsible");
  expect(english).toContain("The site keeps your cookie choices on your device");
  expect(english).not.toContain("Messages are kept");
});

test("sends rights requests to the phone when there is no email", () => {
  const options = {
    controller: { name: "Bar", address: "Vale do Lobo", phone: "+351 289 000 000", website: "https://bar.pt" },
    updated: "2026-11-13",
    recipients: [],
  };
  expect(text(privacyPolicy(options, "en"))).toContain("Call us on +351 289 000 000; we answer within one month.");
  expect(text(privacyPolicy(options, "pt"))).toContain("Ligue-nos para +351 289 000 000; respondemos");
  expect(text(privacyPolicy(options, "en"))).toContain("You can reach us at +351 289 000 000.");
});

describe("an account system", () => {
  const accounts = { ...full, accounts: { signInDays: 90, cookieDays: 400, backupDays: 35, penalties: true } };
  const text = (locale: "en" | "pt", options: PrivacyOptions = accounts) =>
    privacyPolicy(options, locale)
      .sections.flatMap(({ paragraphs, items = [] }) => [...paragraphs, ...items])
      .join("\n");

  test("says what an account holds, and why", () => {
    const english = text("en");
    expect(english).toContain(
      "When you create an Account, we keep its Name, its Identifier, its Emails, its Authentication Methods",
    );
    expect(english).toContain("the secret of each Authenticator Application (encrypted)");
    expect(english).toContain("which methods are Required");
    expect(english).toContain("its Accesses (each with its creation and expiration dates, and only a one-way code");
    expect(english).toContain("the Authorization Groups it belongs to");
    expect(english).toContain("the Applications it defines");
    expect(english).toContain("its Notifications, until you delete them");
    expect(english).toContain("the Communications you turned off");
    expect(english).toContain("its Avatar, the file exactly as you uploaded it");
    expect(english).toContain("Article 6(1)(b) GDPR");
  });

  test("says what an account does not keep", () => {
    const english = text("en");
    expect(english).toContain(
      "We do not keep a birthday, a history of what you do, the devices you use or recovery codes.",
    );
    expect(english).toContain("deleted once used, or once they expire after 10 minutes");
    expect(english).not.toContain("two-step verification");
    expect(english).not.toContain("inactivity");
  });

  test("says how an Email typed to sign in is kept, and how attempts are limited", () => {
    const english = text("en");
    expect(english).toContain("An Email you type to sign in or create an Account");
    expect(english).toContain("one-way codes (HMAC) of IP addresses");
  });

  test("explains the cookie that keeps the accounts signed in on the browser", () => {
    const english = text("en");
    expect(english).toContain("up to five Accounts");
    expect(english).toContain("for at most 400 days");
    expect(english).toContain("signing in lasts 90 days");
    expect(text("pt")).toContain("durante 400 dias, no máximo");
  });

  test("says what Applications and Penalties keep after an account is deleted", () => {
    const english = text("en");
    expect(english).toContain("Sign In with");
    expect(english).toContain("Penalties are attached to the Identifier and the Emails, not to the Account");
    expect(english).toContain("preventing abuse");
    expect(english).toContain("the daily cleanup deletes them when the Penalty ends");
    const withoutPenalties = text("en", { ...accounts, accounts: { ...accounts.accounts, penalties: false } });
    expect(withoutPenalties).not.toContain("Penalt");
    expect(text("pt", { ...accounts, accounts: { ...accounts.accounts, penalties: false } })).not.toContain("Penaliza");
  });

  test("says how long account data is kept, with no inactivity deletion", () => {
    const english = text("en");
    expect(english).toContain("An Account is kept until you delete it.");
    expect(english).toContain("Deleting it deletes everything in it at once");
    expect(english).toContain("A daily cleanup deletes");
    expect(english).toContain("backups, which are kept for 35 days");
    expect(english).toContain("Download Your Data");
    expect(english).toContain("Account Settings");
  });

  test("in Portuguese", () => {
    const portuguese = text("pt");
    expect(portuguese).toContain(
      "Quando cria uma Conta, guardamos o seu Nome, o seu Identificador, os seus Emails, os seus Métodos de Autenticação",
    );
    expect(portuguese).toContain("Não guardamos a data de nascimento");
    expect(portuguese).toContain("até cinco Contas");
    expect(portuguese).toContain("As Penalizações ficam ligadas ao Identificador e aos Emails, e não à Conta");
    expect(portuguese).toContain("Uma Conta é guardada até a eliminar.");
    expect(portuguese).toContain("cópias de segurança, que são guardadas durante 35 dias");
    expect(portuguese).toContain("Transferir os Seus Dados");
    expect(portuguese).toContain("Definições da Conta");
    expect(portuguese).not.toContain("inatividade");
  });

  test("a day of access and a day of backups are said in the singular", () => {
    const options = { ...full, accounts: { signInDays: 1, cookieDays: 1, backupDays: 1, penalties: false } };
    expect(text("en", options)).toContain("for at most 1 day");
    expect(text("en", options)).toContain("signing in lasts 1 day");
    expect(text("en", options)).toContain("kept for 1 day");
    expect(text("pt", options)).toContain("durante 1 dia, no máximo");
    expect(text("pt", options)).toContain("guardadas durante 1 dia");
  });
});

test("says when forms are checked for bots, only then", () => {
  const english = text(privacyPolicy({ ...full, botCheck: true }, "en"));
  expect(english).toContain("checks technical signals from your browser");
  expect(english).toContain("Article 6(1)(f) GDPR");
  expect(text(privacyPolicy({ ...full, botCheck: true }, "pt"))).toContain("verifica sinais técnicos do seu navegador");
  expect(text(privacyPolicy(full, "en"))).not.toContain("technical signals");
});

test("names the safeguards for transfers to the United States, and how to get a copy", () => {
  const english = text(privacyPolicy(full, "en"));
  expect(english).toContain("EU–US Data Privacy Framework");
  expect(english).toContain("standard contractual clauses");
  expect(english).toContain("ask us for a copy");
  expect(text(privacyPolicy(full, "pt"))).toContain("pedir-nos uma cópia");
});

test("every heading is in Title Case, in both languages", () => {
  expect([privacyPolicy(full, "en").title, ...privacyPolicy(full, "en").sections.map(({ title }) => title)]).toEqual([
    "Privacy Policy",
    "Who We Are",
    "What We Collect, and Why",
    "Who Receives It",
    "Transfers Outside the European Union",
    "How Long We Keep It",
    "Your Rights",
    "How to Ask, or Complain",
    "Changes",
  ]);
  expect(privacyPolicy(full, "pt").sections.map(({ title }) => title)).toEqual([
    "Quem Somos",
    "O que Recolhemos, e Porquê",
    "Quem os Recebe",
    "Transferências para Fora da União Europeia",
    "Durante Quanto Tempo os Guardamos",
    "Os Seus Direitos",
    "Como Pedir, ou Reclamar",
    "Alterações",
  ]);
});
