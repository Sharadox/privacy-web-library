import { regionalTag } from "@sharadox/internationalization-web-library/language-tag";
import type {
  PolicySection,
  PrivacyLocale,
  PrivacyOptions,
  PrivacyPolicy,
  Words,
} from "@sharadox/privacy-web-library/privacy-policy/type";

const CNPD = { name: "Comissão Nacional de Proteção de Dados (CNPD)", url: "https://www.cnpd.pt" };

/** A number of days as people write it: "1 day", "35 days" / "1 dia", "35 dias". */
const days = (count: number, locale: PrivacyLocale) =>
  `${count} ${locale === "en" ? (count === 1 ? "day" : "days") : count === 1 ? "dia" : "dias"}`;

/** A number of years as people write it: "1 year", "2 years" / "1 ano", "2 anos". */
const years = (count: number, locale: PrivacyLocale) =>
  `${count} ${locale === "en" ? (count === 1 ? "year" : "years") : count === 1 ? "ano" : "anos"}`;

/** Joins a list as people write it: "a, b and c" / "a, b e c". */
const list = (items: readonly string[], locale: PrivacyLocale) =>
  items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} ${locale === "en" ? "and" : "e"} ${items.at(-1)}`;

/**
 * A GDPR (RGPD) privacy policy in English or Portuguese, written from what the site really collects: who is
 * responsible, what is collected and why (with the legal basis), who receives it and where, how long it is kept, the
 * visitor's rights and where to complain (Portugal's CNPD by default). Render it with `PrivacyPolicyView`.
 *
 * @example
 * const policy = privacyPolicy({ controller, updated: "2026-11-12", recipients: [vercel] }, "pt");
 */
export function privacyPolicy(options: PrivacyOptions, locale: PrivacyLocale): PrivacyPolicy {
  const { controller, contactForm, remembered = [], consentRecord, maps, recipients, accounts, botCheck } = options;
  const authority = options.authority ?? CNPD;
  const say = (words: Words) => words[locale];
  const en = locale === "en";
  const legalName = controller.legalName ?? controller.name;
  const retentionMonths = contactForm?.retentionMonths ?? 24;
  const date = new Date(`${options.updated}T12:00:00Z`).toLocaleDateString(regionalTag(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const reach = [controller.email, controller.phone].filter(Boolean) as string[];

  const collected: string[] = [];
  if (contactForm) {
    const fields = list(contactForm.fields.map(say), locale);
    collected.push(
      en
        ? `When you send us a message through the form, we receive what you write in it (${fields}) and the address of your internet connection (IP address), which we use only to stop abuse. We use your message to answer you and arrange what you ask for. The legal basis is taking steps at your request before a contract (Article 6(1)(b) GDPR).`
        : `Quando nos envia uma mensagem pelo formulário, recebemos o que escreve (${fields}) e o endereço da sua ligação à internet (endereço IP), que usamos apenas para impedir abusos. Usamos a sua mensagem para lhe responder e tratar do que nos pede. O fundamento é a realização de diligências pré-contratuais a seu pedido (artigo 6.º, n.º 1, alínea b) do RGPD).`,
    );
  }
  if (botCheck) {
    collected.push(
      en
        ? "When you send a form, the company that hosts the site checks technical signals from your browser to tell a person from a bot, before anything is sent. The legal basis is our legitimate interest in keeping the forms free of spam and abuse (Article 6(1)(f) GDPR)."
        : "Quando envia um formulário, a empresa que aloja o site verifica sinais técnicos do seu navegador para distinguir uma pessoa de um robô, antes de enviar o que quer que seja. O fundamento é o nosso interesse legítimo em proteger os formulários de spam e de abusos (artigo 6.º, n.º 1, alínea f) do RGPD).",
    );
  }
  if (accounts) {
    const punished = accounts.punishments;
    const warningMonths = accounts.inactivityWarningMonths;
    const single = warningMonths.length === 1 && warningMonths[0] === 1;
    const warningText = `${list(warningMonths.map(String), locale)} ${
      en ? (single ? "month" : "months") : single ? "mês" : "meses"
    } ${en ? "before" : "antes"}`;
    collected.push(
      en
        ? "When you create an Account, we keep its Name, its Identifier, its Emails, its Authentication Methods and which methods are Required, the secret of each Authenticator Application (encrypted), its Accesses (each with its kind: Human when made by signing in, Artificial Intelligence or Application for a key you create for an artificial intelligence agent or a program's code; its creation and expiration dates, and only a one-way code of its token, never the token itself), the Roles it has in each Application, the Applications it defines, the Applications it uses (its Application Accounts), its Communications in each Application, until you delete them, the Communications you turned off, in each Application and for each Email (only Authentication Codes can't be turned off), the language its emails are written in (English unless you choose another), the day it was last used, and its Avatar, the file exactly as you uploaded it. We use all this to give you the Account and keep it safe. The legal basis is the contract you accept by creating it (Article 6(1)(b) GDPR). Every record we keep also notes when it was created and last changed, and which Account did it (through its Application Account; none when our own daily routines did it), so that changes can be accounted for; if that Account is deleted, the note of it is emptied."
        : "Quando cria uma Conta, guardamos o seu Nome, o seu Identificador, os seus Emails, os seus Métodos de Autenticação e quais são Obrigatórios, o segredo de cada Aplicação de Autenticação (cifrado), os seus Acessos (cada um com o seu tipo: Humano quando criado ao entrar, Inteligência Artificial ou Aplicação para uma chave que crie para um agente de inteligência artificial ou o código de um programa; as datas de criação e de expiração, e apenas um código irreversível do seu token, nunca o próprio token), as Funções que tem em cada Aplicação, as Aplicações que define, as Aplicações que usa (as suas Contas de Aplicações), as suas Comunicações em cada Aplicação, até as eliminar, as Comunicações que desligou, em cada Aplicação e para cada Email (só os Códigos de Autenticação não podem ser desligados), o idioma em que lhe escrevemos (inglês, se não escolher outro), o dia em que foi usada pela última vez, e o seu Avatar, o ficheiro tal como o enviou. Usamos tudo isto para lhe dar a Conta e a manter segura. O fundamento é o contrato que aceita ao criá-la (artigo 6.º, n.º 1, alínea b) do RGPD). Cada registo que guardamos indica também quando foi criado e alterado pela última vez, e que Conta o fez (pela sua Conta de Aplicação; nenhuma quando foram as nossas rotinas diárias), para se poder prestar contas das alterações; se essa Conta for eliminada, essa indicação é apagada.",
      en
        ? "We do not keep a birthday, a history of what you do, the devices you use or recovery codes. Authentication Codes are kept only as one-way codes, and deleted once used, or once they expire after 10 minutes (or after five wrong tries)."
        : "Não guardamos a data de nascimento, um histórico do que faz, os dispositivos que usa nem códigos de recuperação. Os Códigos de Autenticação só são guardados como códigos irreversíveis, e são eliminados assim que usados, ou quando expiram, ao fim de 10 minutos (ou depois de cinco tentativas erradas).",
      en
        ? "Every file you upload (the Avatar) is checked by the site's own code before it is stored: its real type is read from its content and must match its name, its size and dimensions are limited, and the image is decoded in full to prove it valid; files that are also another kind of file, and SVG images with scripts or links to outside content, are refused. The check runs on our servers: nothing is sent to an outside scanner."
        : "Cada ficheiro que envia (o Avatar) é verificado pelo próprio código do site antes de ser guardado: o seu tipo real é lido do conteúdo e tem de corresponder ao nome, o tamanho e as dimensões são limitados, e a imagem é descodificada por inteiro para provar que é válida; ficheiros que são também outro tipo de ficheiro, e imagens SVG com scripts ou ligações a conteúdo externo, são recusados. A verificação corre nos nossos servidores: nada é enviado a um analisador externo.",
      en
        ? "An Email you type to sign in or create an Account receives an Authentication Code; if no Account is made with it, the daily cleanup deletes it. To protect Accounts from abuse, we limit attempts with one-way codes (HMAC) of IP addresses, deleted once unused for a day. The legal basis is our legitimate interest in keeping Accounts safe (Article 6(1)(f) GDPR)."
        : "Um Email que escreva para entrar ou criar uma Conta recebe um Código de Autenticação; se não for criada nenhuma Conta com ele, a limpeza diária elimina-o. Para proteger as Contas de abusos, limitamos as tentativas com códigos irreversíveis (HMAC) dos endereços IP, eliminados depois de um dia sem uso. O fundamento é o nosso interesse legítimo em manter as Contas seguras (artigo 6.º, n.º 1, alínea f) do RGPD).",
      en
        ? `Each browser keeps up to five Accounts signed in, in a cookie only the site can read: it holds each Account's Access token and which Account is in use, for at most ${days(accounts.cookieDays, locale)} or until you sign out. An Access made by signing in doesn't expire, unless you check "Delete this Access after 30 days" when you sign in; one you create in Account Settings lasts until the date you choose; any of them ends when you delete it, and each Access is valid in one Application only. This cookie is strictly necessary for the Account you asked for and needs no consent (Lei 41/2004, Article 5).`
        : `Cada navegador mantém até cinco Contas com sessão iniciada, num cookie que só o site consegue ler: guarda o token do Acesso de cada Conta e qual delas está em uso, durante ${days(accounts.cookieDays, locale)}, no máximo, ou até terminar sessão. Um Acesso criado ao entrar não expira, a menos que marque «Eliminar este Acesso após 30 dias» ao entrar; um que crie nas Definições da Conta dura até à data que escolher; qualquer um termina quando o eliminar, e cada Acesso só é válido numa Aplicação. Este cookie é estritamente necessário para a Conta que pediu e não precisa de consentimento (Lei 41/2004, artigo 5.º).`,
      en
        ? `If you use your Account to sign in to an Application someone else defined (Sign In with ${controller.name}), that Application receives a code that identifies your Account and an Access limited to its own Actions, and it answers for what it does with them. Whoever defines an Application sees the Identifiers of the Accounts that have its Roles${punished ? " and the Punishment Reviews sent to it" : ""}.`
        : `Se usar a sua Conta para entrar numa Aplicação definida por outra pessoa (Entrar com ${controller.name}), essa Aplicação recebe um código que identifica a sua Conta e um Acesso limitado às suas próprias Ações, e responde pelo que faz com eles. Quem define uma Aplicação vê os Identificadores das Contas que têm as suas Funções${punished ? " e as Revisões de Punição que lhe são enviadas" : ""}.`,
      en
        ? `An Account no one has used for ${years(accounts.inactivityYears, locale)} is deleted, with everything in it and the Applications it owns; using it means signing in or using one of its Accesses, recorded at most once a day. We email its Emails a warning ${warningText}, and you can turn these warnings off in Account Settings (Communications), for each Email or for all of them, through the link in the warning (for that Email), or with your mail app's one-click unsubscribe. The legal basis is our legal obligation to keep personal data no longer than needed (Article 5(1)(e) GDPR).`
        : `Uma Conta que ninguém use durante ${years(accounts.inactivityYears, locale)} é eliminada, com tudo o que contém e as Aplicações de que é dona; usá-la é entrar ou usar um dos seus Acessos, registado no máximo uma vez por dia. Enviamos um aviso aos seus Emails ${warningText}, e pode desligar estes avisos nas Definições da Conta (Comunicações), para cada Email ou para todos, pela ligação no aviso (para esse Email), ou com a anulação da subscrição num clique da sua aplicação de email. O fundamento é a nossa obrigação de não guardar dados pessoais mais tempo do que o necessário (artigo 5.º, n.º 1, alínea e) do RGPD).`,
    );
    if (punished)
      collected.push(
        en
          ? "Applications publish Rules, and breaking one brings a Punishment, which gives the Account Roles in that Application (a Ban, for example, is a Role that takes away what the Account may do there), for a time or permanent, and only in the Application whose Rule it broke. Punishments are attached to the Identifier and the Emails, not to the Account, so that deleting the Account doesn't escape them: if you delete your Account while a Punishment lasts, its Identifier and Emails (and the Punishment, with its Punishment Reviews) stay, and the daily cleanup deletes them when the Punishment ends; a permanent Ban keeps them until it is lifted. The legal basis is our legitimate interest in preventing abuse (Article 6(1)(f) GDPR)."
          : "As Aplicações publicam Regras, e quebrar uma traz uma Punição, que dá à Conta Funções nessa Aplicação (um Banimento, por exemplo, é uma Função que retira o que a Conta pode fazer lá), temporárias ou permanentes, e só na Aplicação cuja Regra quebrou. As Punições ficam ligadas ao Identificador e aos Emails, e não à Conta, para que não se possa fugir a elas eliminando a Conta: se eliminar a sua Conta enquanto dura uma Punição, o Identificador e os Emails (e a Punição, com as suas Revisões de Punição) ficam, e a limpeza diária elimina-os quando a Punição termina; um Banimento Permanente guarda-os até ser levantado. O fundamento é o nosso interesse legítimo em prevenir abusos (artigo 6.º, n.º 1, alínea f) do RGPD).",
      );
  }
  collected.push(
    en
      ? "When you visit, the company that hosts the site records technical data (IP address, browser, pages requested and the time) to keep it secure and working. The legal basis is our legitimate interest in a safe, working site (Article 6(1)(f) GDPR); these records are kept for a short time."
      : "Quando nos visita, a empresa que aloja o site regista dados técnicos (endereço IP, navegador, páginas pedidas e a hora) para o manter seguro e a funcionar. O fundamento é o nosso interesse legítimo num site seguro e funcional (artigo 6.º, n.º 1, alínea f) do RGPD); estes registos são guardados por pouco tempo.",
  );
  const kept = [
    ...remembered.map(say),
    ...(consentRecord ? [en ? "your cookie choices" : "as suas escolhas de cookies"] : []),
  ];
  if (kept.length) {
    collected.push(
      en
        ? `The site keeps ${list(kept, locale)} on your device, so it remembers them next time. This is strictly necessary to give you what you asked for and needs no consent (Lei 41/2004, Article 5).`
        : `O site guarda ${list(kept, locale)} no seu dispositivo, para os lembrar da próxima vez. Isto é estritamente necessário para lhe dar o que pediu e não precisa de consentimento (Lei 41/2004, artigo 5.º).`,
    );
  }
  if (maps) {
    collected.push(
      en
        ? "Only if you allow map cookies, the page shows Google Maps: Google then receives your IP address and may set its own cookies. The legal basis is your consent (Article 6(1)(a) GDPR), which you can withdraw at any time in Cookie Preferences."
        : "Só se permitir os cookies de mapas, a página mostra o Google Maps: a Google recebe então o seu endereço IP e pode usar os seus próprios cookies. O fundamento é o seu consentimento (artigo 6.º, n.º 1, alínea a) do RGPD), que pode retirar a qualquer momento nas Preferências de Cookies.",
    );
  }
  collected.push(
    en
      ? "We do not use analytics or advertising trackers, and we never sell your data."
      : "Não usamos ferramentas de análise nem de publicidade, e nunca vendemos os seus dados.",
  );

  const sections: PolicySection[] = [
    {
      title: en ? "Who We Are" : "Quem Somos",
      paragraphs: [
        en
          ? `${legalName}${controller.taxNumber ? ` (NIPC ${controller.taxNumber})` : ""}, ${controller.address}, is responsible for the personal data handled through ${controller.website}. You can reach us at ${list(reach, locale)}.`
          : `${legalName}${controller.taxNumber ? ` (NIPC ${controller.taxNumber})` : ""}, ${controller.address}, é responsável pelos dados pessoais tratados através de ${controller.website}. Pode contactar-nos por ${list(reach, locale)}.`,
      ],
    },
    { title: en ? "What We Collect, and Why" : "O que Recolhemos, e Porquê", paragraphs: collected },
    {
      title: en ? "Who Receives It" : "Quem os Recebe",
      paragraphs: [
        en
          ? "Only the companies that run the services the site needs, bound by contract to use the data solely for that:"
          : "Apenas as empresas que prestam os serviços de que o site precisa, obrigadas por contrato a usar os dados só para isso:",
      ],
      items: recipients.map((recipient) => `${recipient.name}: ${say(recipient.purpose)} (${say(recipient.location)})`),
    },
    {
      title: en ? "Transfers Outside the European Union" : "Transferências para Fora da União Europeia",
      paragraphs: [
        en
          ? "Some of these companies are based in, or keep data on servers in, the United States, so your data is transferred there. Each transfer relies on the European Commission's adequacy decision for the EU–US Data Privacy Framework, for the companies certified under it, or otherwise on the European Commission's standard contractual clauses, part of each company's data processing agreement. You can ask us for a copy of these safeguards."
          : "Algumas destas empresas estão sediadas, ou guardam dados em servidores, nos Estados Unidos, pelo que os seus dados são transferidos para lá. Cada transferência baseia-se na decisão de adequação da Comissão Europeia relativa ao Quadro de Privacidade de Dados UE-EUA, para as empresas certificadas ao abrigo dele, ou, caso contrário, nas cláusulas contratuais-tipo da Comissão Europeia, que fazem parte do acordo de tratamento de dados de cada empresa. Pode pedir-nos uma cópia destas garantias.",
      ],
    },
    {
      title: en ? "How Long We Keep It" : "Durante Quanto Tempo os Guardamos",
      paragraphs: [
        ...(contactForm
          ? [
              en
                ? `Messages are kept for ${retentionMonths} months after our last contact, unless they become part of a contract or the law asks us to keep them longer.`
                : `As mensagens são guardadas durante ${retentionMonths} meses após o nosso último contacto, salvo se fizerem parte de um contrato ou a lei exigir que as guardemos mais tempo.`,
            ]
          : []),
        ...(accounts
          ? [
              en
                ? `An Account is kept until you delete it, or until it goes unused for ${years(accounts.inactivityYears, locale)}, as said above. Deleting it deletes everything in it at once (the Avatar file first)${accounts.punishments ? ", except what a Punishment holds, as said above" : ""}; an Account that owns Applications deletes them first. A daily cleanup deletes what has no use anymore: expired Authentication Codes and Accesses${accounts.punishments ? ", ended Punishments" : ""}, Identifiers and Emails no Account${accounts.punishments ? " and no Punishment" : ""} holds, files with no record, and inactive Accounts. Copies in our backups, which are kept for ${days(accounts.backupDays, locale)}, encrypted, in a storage place of their own, are then deleted.`
                : `Uma Conta é guardada até a eliminar, ou até ficar sem uso durante ${years(accounts.inactivityYears, locale)}, como dito acima. Eliminá-la apaga logo tudo o que contém (primeiro o ficheiro do Avatar)${accounts.punishments ? ", exceto o que uma Punição retém, como dito acima" : ""}; uma Conta que seja dona de Aplicações elimina-as primeiro. Uma limpeza diária elimina o que já não tem uso: Códigos de Autenticação e Acessos expirados${accounts.punishments ? ", Punições terminadas" : ""}, Identificadores e Emails que nenhuma Conta${accounts.punishments ? " nem nenhuma Punição" : ""} tem, ficheiros sem registo, e Contas inativas. O que estiver nas cópias de segurança, que são guardadas durante ${days(accounts.backupDays, locale)}, cifradas, num local de armazenamento próprio, é depois apagado.`,
            ]
          : []),
        en
          ? "What the site keeps on your device stays until you clear it in your browser."
          : "O que o site guarda no seu dispositivo fica até o apagar no seu navegador.",
      ],
    },
    {
      title: en ? "Your Rights" : "Os Seus Direitos",
      paragraphs: [
        en
          ? `You may ask us, at any time and free of charge, to:`
          : `Pode pedir-nos, a qualquer momento e sem custos, para:`,
      ],
      items: en
        ? [
            "see the data we hold about you, and get a copy",
            "correct it",
            "delete it",
            "limit how we use it",
            "receive it in a common format, or have it sent to someone else",
            "object to how we use it",
            "withdraw any consent you gave, without affecting what was done before",
          ]
        : [
            "ver os dados que temos sobre si, e receber uma cópia",
            "corrigi-los",
            "apagá-los",
            "limitar o modo como os usamos",
            "recebê-los num formato comum, ou enviá-los a outra entidade",
            "opor-se ao modo como os usamos",
            "retirar um consentimento que tenha dado, sem afetar o que foi feito antes",
          ],
    },
    {
      title: en ? "How to Ask, or Complain" : "Como Pedir, ou Reclamar",
      paragraphs: [
        ...(accounts
          ? [
              en
                ? "With an Account, you can do most of this yourself in Account Settings: correct its Name, Identifier, Emails and language, delete Accesses and Communications, turn each Communication off in the Application or for each Email, delete an Application Account (everything you have in one Application, not your Account), download all its data as a file (Data, Download Your Data), and delete it (Data, Delete Account)."
                : "Com uma Conta, pode fazer quase tudo isto nas Definições da Conta: corrigir o Nome, o Identificador, os Emails e o idioma, eliminar Acessos e Comunicações, desligar cada Comunicação na Aplicação ou para cada Email, eliminar uma Conta de Aplicação (tudo o que tem numa Aplicação, não a sua Conta), transferir todos os dados num ficheiro (Dados, Transferir os Seus Dados), e eliminá-la (Dados, Eliminar Conta).",
            ]
          : []),
        en
          ? `${controller.email ? `Write to ${controller.email}` : `Call us on ${controller.phone}`}; we answer within one month. If you think we have not handled your data properly, you may complain to the ${authority.name} (${authority.url}).`
          : `${controller.email ? `Escreva para ${controller.email}` : `Ligue-nos para ${controller.phone}`}; respondemos no prazo de um mês. Se considerar que não tratámos bem os seus dados, pode apresentar reclamação à ${authority.name} (${authority.url}).`,
      ],
    },
    {
      title: en ? "Changes" : "Alterações",
      paragraphs: [
        en
          ? "If anything here changes, we update this page; the date at the top shows the current version."
          : "Se algo aqui mudar, atualizamos esta página; a data no topo indica a versão em vigor.",
      ],
    },
  ];
  return {
    title: en ? "Privacy Policy" : "Política de Privacidade",
    updated: en ? `Last updated: ${date}` : `Última atualização: ${date}`,
    sections,
  };
}
