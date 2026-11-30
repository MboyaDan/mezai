// Legal pages (brief 6.1 and 12). Drafts written from the brief and from what
// the software actually does. Not legal advice: a Kenyan advocate reviews them
// before launch (DG-05). Each document is versioned; Stage 7 stores the
// version a contributor accepted. Raise the version whenever the text changes.

import { brand } from "@/lib/brand";
import { legalMeta, type LegalMeta } from "./legal-index";

export type LegalBlock = string | { list: string[] };
export type LegalSection = { heading: string; body: LegalBlock[] };

export type LegalDoc = LegalMeta & {
  summary: string;
  sections: LegalSection[];
  /** Points the advocate must settle; shown on the page while it is a draft. */
  openPoints: string[];
};

const entity = brand.legalEntity;
const who = `${brand.name} is operated by ${entity}, ${brand.city}, Kenya`;
const contactLine =
  "To ask a question or exercise a right, write to us through the contact form on this site and say it is a data protection request.";

export const legalDocs: LegalDoc[] = [
  {
    ...legalMeta("privacy"),
    summary: `How ${entity} collects, uses and protects personal data on ${brand.name}, under Kenya's Data Protection Act, 2019.`,
    sections: [
      {
        heading: "Who we are",
        body: [
          `${who}. ${entity} decides why and how the personal data described here is used, so it is the data controller. When we process task data for a client, the client decides what that data is for and we act on their instructions.`,
        ],
      },
      {
        heading: "What we collect",
        body: [
          "We collect the minimum we need for each purpose.",
          {
            list: [
              "If you send a project enquiry: your name, organisation, email address and what you tell us about the project.",
              "If you apply as a contributor: your name, email address, a password (stored only as a one-way hash) unless you sign in with Google, languages and how well you know them, dialects, subject areas, education level, weekly availability, an M-Pesa phone number for payments, and your National ID number. We do not keep the ID number itself: we store only a one-way code made from it with a secret key, and its last 3 digits.",
              "When you apply: short answers about your studies and relevant experience and why you want the work, and, if you choose to add them, a LinkedIn link and a CV as a PDF. If we invite you to a short phone interview, we keep the interviewer's scores and brief notes. We do not record the call.",
              "If you choose to sign in with Google: Google tells us your Google account ID, the email address on the account, that Google has verified it, and your name. We keep the account ID and email to recognise you at your next sign-in, and use the name only when we create your account. We do not receive your Google password and do not keep your profile photo or any Google access token.",
              "If you work as a contributor: the tasks you are assigned, your answers and their revisions, time spent on tasks, review decisions and feedback, gold-question results, your quality and trust scores, and your earnings and payouts.",
              "If you use the workspace for a client: your name, work email, organisation and role.",
              "For everyone who signs in: the date and version of the documents you accepted, your session, and a security record of important actions (who did what and when, with an IP address).",
            ],
          },
          "We do not ask contributors for identity documents, photographs or selfies during the pilot.",
        ],
      },
      {
        heading: "Why we use it",
        body: [
          {
            list: [
              "To reply to enquiries and plan projects (our legitimate interest in answering people who contact us).",
              "To run the contributor relationship: qualification, assigning tasks, measuring quality, paying for approved work (performing our agreement with you).",
              "To decide whether to offer you work: a person on our team reads your application, your test results and the interview scores and makes every decision; no decision is made by software alone (steps you ask us to take before an agreement, and our legitimate interest in choosing contributors).",
              "To make sure each person has only one contributor account and is paid under their own name: we compare the code made from your National ID number, and your M-Pesa number, with other accounts. Before your first payment our operations team checks that the name M-Pesa shows for your number matches your profile name. When we pay through M-Pesa directly, M-Pesa tells us the name your number is registered to with each payment; we compare it with your profile name automatically, keep only whether they matched, and do not store the name. If they do not match, the payment already made stands, further payments wait, and our team contacts you (legitimate interest in preventing fraud, and performing our agreement with you).",
              "To keep the platform secure: sign-in protection, rate limits and audit records (legitimate interest and legal obligation).",
              "To keep payment and tax records (legal obligation).",
              "Where we rely on your consent, we record which version you accepted and when, and you can withdraw it at any time.",
            ],
          },
        ],
      },
      {
        heading: "Quality scores and automatic decisions",
        body: [
          "Contributor work is scored against gold questions and compared with other contributors. If a trust score falls below the project's minimum, the account is paused automatically and the operations team is notified. You can ask for a person to review any automatic pause, and we will explain the scores behind it.",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "We do not sell personal data.",
          {
            list: [
              "Clients see contributor ID numbers, skills and languages covered, and quality figures. They do not see contributors' names, email addresses or phone numbers.",
              "Contributors never see who submitted an enquiry, and see a client's name only if the project allows it.",
              "Safaricom processes M-Pesa phone numbers and amounts when we pay contributors.",
              "If you sign in with Google, Google learns that you signed in to MezAI. Google's own privacy policy covers what it does with that.",
              "Service providers that host the platform, store files and send email process data on our instructions. They are listed in this notice before launch.",
              "Authorities, when the law requires it.",
            ],
          },
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          {
            list: [
              "Client task content and submissions: deleted or anonymised 90 days after a project closes, sooner if the client asks.",
              "Payment, ledger and audit records: at least 7 years, for tax purposes. If you ask us to delete your data, we anonymise your identity in these records where the law allows.",
              "Enquiries that do not become a project: 24 months after the last contact.",
              "Contributor accounts: until you close the account, then as above for payment records.",
              "The link to your Google account, if you use one: while your account exists; deleted when your data is deleted.",
              "A CV you upload: deleted as soon as an application is declined, otherwise 90 days after the screening decision. You can delete it yourself at any time.",
              "Application answers and interview scores and notes: while your account exists, then deleted with it.",
              "The code made from your National ID number and its last 3 digits: while your account exists, and after it closes only for as long as needed to stop the same person opening a second account.",
            ],
          },
        ],
      },
      {
        heading: "How we protect it",
        body: [
          "Contributors receive only the items assigned to them, one at a time, never a whole dataset. Each client organisation's data is separated in the database. Passwords are hashed, sessions expire, and phone numbers are masked in lists and logs.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Under the Data Protection Act, 2019 you have the right to be told how your data is used, to see the data we hold about you, to object to its use, to have it corrected or deleted, and to receive it in a portable form.",
          contactLine,
          "If you are not satisfied with our answer, you can complain to the Office of the Data Protection Commissioner (ODPC).",
        ],
      },
      {
        heading: "Changes",
        body: [
          "When this notice changes, we raise its version number and date. Contributors are asked to accept a new version before their next task.",
        ],
      },
    ],
    openPoints: [
      "ODPC registration of ELS as data controller and processor (DG-05); add the registration details if required.",
      "Name the hosting, storage and email providers and where they process data (Stage 19), and the safeguards for any transfer outside Kenya.",
      "Confirm the lawful basis for each purpose and whether contributor processing needs consent as well as contract.",
      "Confirm the 24-month retention for enquiries that do not proceed (an assumption, A-032).",
      "Add a dedicated data protection contact address once one exists (Q2).",
      "New in this draft: screening data (application answers, optional CV, interview scores and notes; D-100). Confirm the lawful basis and the 90-day CV retention.",
      "Added in 0.5: optional sign-in with Google for contributors (D-171): what Google sends us, what we keep, and that Google learns of each sign-in. Confirm the wording and whether Google needs naming as a recipient.",
      "Added in 0.4: the automatic comparison of M-Pesa's registered name with the profile name on each direct payment (D-139). Confirm the lawful basis and that keeping only the result is enough.",
      "Added in 0.2: the National ID number (D-078). The brief said “M-Pesa number only”: confirm the lawful basis for collecting it, the retention period for the code after an account closes, and whether a DPIA is needed.",
    ],
  },
  {
    ...legalMeta("terms"),
    summary: `The terms for using the ${brand.name} website. Contributors also agree to the contributor terms; clients sign a separate agreement.`,
    sections: [
      {
        heading: "Who these terms are with",
        body: [`${who}. By using this website you agree to these terms.`],
      },
      {
        heading: "Using the site",
        body: [
          {
            list: [
              "Use the site lawfully and do not try to break, overload or get around its security.",
              "Do not scrape, copy in bulk or reuse the site's content for another service.",
              "Keep your sign-in details to yourself. You are responsible for what happens under your account.",
            ],
          },
        ],
      },
      {
        heading: "What the site says",
        body: [
          "We describe our services as accurately as we can. Figures on the site show their source and the date they were checked. Product screens labelled “Demonstration” use invented data. Nothing on the site is an offer; work starts only under a written agreement.",
        ],
      },
      {
        heading: "Ownership",
        body: [
          `The site's text, design and software belong to ${entity} or its licensors. Photographs are used under their photographers' licences and credited where they appear. Client data belongs to the client.`,
        ],
      },
      {
        heading: "Liability",
        body: [
          "The site is provided as it is. To the extent the law allows, we are not liable for losses caused by relying on the site's general information or by the site being unavailable. Nothing here limits liability that cannot be limited under Kenyan law.",
        ],
      },
      {
        heading: "Law",
        body: ["These terms are governed by the laws of Kenya, and Kenyan courts have jurisdiction."],
      },
    ],
    openPoints: [
      "Confirm the liability wording and governing-law clause.",
      "Decide whether MezAI is a registered business name of ELS (DG-01) and update the entity line.",
    ],
  },
  {
    ...legalMeta("contributor-terms"),
    summary: `The agreement between ${entity} and each person who does paid task work on ${brand.name}.`,
    sections: [
      {
        heading: "The relationship",
        body: [
          `You work as an independent contractor, not an employee of ${entity}. You choose when and how much you work. There is no minimum or guaranteed amount of work.`,
        ],
      },
      {
        heading: "Joining and qualifying",
        body: [
          "You must be at least 18 and give true details. Joining has four steps: a short application, which our team reads; a qualification test; a short phone interview to the M-Pesa number on your profile; and a check of your details. Each is done once. A project that needs a new skill asks only for a short test in that skill. We decide whether to approve an application and which projects you are eligible for, and we tell you the reason if we do not go ahead.",
          "One person, one account. You give your own National ID number and an M-Pesa number registered in your name. A number that is already on another account cannot be used, and we may remove duplicate accounts. Your account becomes active only after we have checked these details.",
        ],
      },
      {
        heading: "Doing the work",
        body: [
          {
            list: [
              "Follow each project's instructions and rubric.",
              "Do the work yourself. Do not share your account or pass tasks to anyone else.",
              "Do not use AI tools to produce your answers unless the project instructions allow it.",
              "Skip a task, with a reason, if you cannot do it well. Report harmful content; you never have to complete a task you find distressing.",
            ],
          },
        ],
      },
      {
        heading: "Quality",
        body: [
          "Some tasks are gold questions with known answers, and some items are done by several contributors so answers can be compared. Your scores are shown to you with an explanation. Reviewers may accept or reject work; a rejection always comes with a reason you can see. If your trust score falls below a project's minimum, your account may be paused, and you can ask for a person to review it.",
        ],
      },
      {
        heading: "Pay",
        body: [
          "Each project states its rate per task before you start. You earn for each task that is approved. Approved earnings are paid to the M-Pesa number on your profile, which must be registered in your name, in batches. Before your first payment we check that the name M-Pesa shows matches your profile name, and when we pay through M-Pesa directly the name is compared again with each payment. If it does not match, the payment already made stands and later payments wait until we have spoken to you.",
        ],
      },
      {
        heading: "Confidentiality",
        body: [
          "Task content belongs to our clients and is confidential. Do not copy, screenshot, download, share or paste it anywhere outside the platform, including into AI chatbots or translation tools, during or after your work. The contributor non-disclosure agreement, which you accept separately, sets out exactly what is confidential and what you must do. It continues after you stop contributing.",
        ],
      },
      {
        heading: "Your work",
        body: [
          `Everything you submit for a task becomes the property of ${entity} or its client when it is paid for, and you give up any claim to it. You confirm the work is your own.`,
        ],
      },
      {
        heading: "Ending",
        body: [
          "You can stop at any time and ask us to close your account; approved earnings are still paid. We can pause or remove an account for breaking these terms, the code of conduct or the non-disclosure agreement, and we tell you why.",
        ],
      },
    ],
    openPoints: [
      "Contractor classification, withholding tax and the emerging Kenyan fair-pay framework for AI data work (DG-04).",
      "Confirm the transfer of rights in submitted work and the confidentiality wording.",
      "Payout schedule and minimum payout amount, once Stage 14 sets them.",
      "Whether contributors outside Kenya can join, and what changes for them.",
      "Added in 0.5: the code of conduct replaces the acceptable use policy, and confidentiality is set out in a separate non-disclosure agreement; both are accepted separately (D-173).",
      "Added in 0.3: the screening steps (D-100).",
      "Added in 0.4: the name check on each direct M-Pesa payment (D-139).",
      "Added in 0.2: the one-account rule and the M-Pesa name check (D-078).",
    ],
  },
  {
    ...legalMeta("code-of-conduct"),
    summary: `How everyone who works on ${brand.name} tasks is expected to behave, and what you can expect from us. It is part of the contributor terms and replaces the acceptable use policy.`,
    sections: [
      {
        heading: "Why this code exists",
        body: [
          `Our clients rely on the data you help create, and other contributors rely on each other to be fair. This code sets out how we work together. It applies to everyone who does task work on ${brand.name}, from the moment you apply until you stop contributing, and it is part of the contributor terms.`,
        ],
      },
      {
        heading: "Honest work",
        body: [
          {
            list: [
              "Answer from your own judgement and follow each project's instructions and rubric.",
              "Do the work yourself. Hold one account only, do not share it, and do not let anyone else work on your tasks.",
              "Do not use AI tools, scripts or other automation to produce answers, unless the project instructions allow it.",
              "Do not submit random, rushed or copied answers to earn faster.",
              "Do not try to find or guess the gold questions, and do not agree answers with other contributors.",
              "If you cannot do a task well, skip it and say why.",
            ],
          },
        ],
      },
      {
        heading: "Respect for people",
        body: [
          {
            list: [
              "Treat other contributors, reviewers and our staff with respect, including in rationales, feedback and messages.",
              "No harassment, threats, insults or discrimination, including on the grounds of ethnicity, tribe, religion, gender, disability, age or where someone is from.",
              "Do not add offensive or irrelevant material to your answers. Where a task asks you to judge harmful content, describe it only as much as the task needs.",
              "Do not contact our clients about their projects. Questions about a project come to us.",
            ],
          },
        ],
      },
      {
        heading: "Fairness and conflicts of interest",
        body: [
          "If a task involves a person or organisation you have a personal or business link with, so that you might not be able to judge it fairly, skip it and give that as the reason.",
          "Do not offer or accept money, gifts or favours to influence a review, a score, an approval or a payment.",
        ],
      },
      {
        heading: "Keeping the platform and its content safe",
        body: [
          {
            list: [
              "Keep task content confidential, as the non-disclosure agreement sets out.",
              "Do not try to see items that are not assigned to you, or to get around the platform's limits or security.",
              "Keep your password to yourself. If you think someone else has used your account, change your password and tell us straight away.",
            ],
          },
        ],
      },
      {
        heading: "Your wellbeing",
        body: [
          "Take breaks. Some projects involve content that can be upsetting. You never have to complete a task you find distressing: skip it, and report content that is harmful, illegal or should not be in the dataset. Skipping for these reasons never counts against you.",
        ],
      },
      {
        heading: "What you can expect from us",
        body: [
          {
            list: [
              "Clear instructions and a stated rate before you start a project.",
              "A reason you can read whenever work is rejected, an account is paused or removed, or pay is corrected.",
              "Respectful feedback from reviewers and staff.",
              "A person to review a pause if you ask for one.",
            ],
          },
        ],
      },
      {
        heading: "Raising a concern",
        body: [
          "If you see something that breaks this code, or you are treated in a way it does not allow, write to us through the contact form on this site and say it is a contributor concern. We look into every concern, and we do not penalise anyone for raising one in good faith.",
        ],
      },
      {
        heading: "If the code is broken",
        body: [
          "Depending on how serious it is, we may reject the affected work, pause the account or remove it, and we tell you the reason. Paid work that breaks this code can be reversed with a visible correction in your ledger. You can reply with your side through the contact form, and a member of our team, not an automatic rule, looks at it.",
        ],
      },
    ],
    openPoints: [
      "Replaces the acceptable use policy 0.1 (D-173); every rule from it is kept here.",
      "Confirm that reversing pay for work that breaks the code is lawful and how it is notified.",
      "Confirm the protected grounds listed under respect for people against Kenyan law.",
      "Whether a fixed time limit is needed for replying to a removal, and who reviews it.",
    ],
  },
  {
    ...legalMeta("contributor-nda"),
    summary: `What you must keep confidential while and after you work on ${brand.name}, agreed between you and ${entity}. It is part of the contributor terms and is accepted separately.`,
    sections: [
      {
        heading: "Who this agreement is between",
        body: [
          `This agreement is between ${entity} ("we") and you, as a contributor on ${brand.name}. It protects information you see because you work on our tasks, including information that belongs to our clients. You accept it when you tick the box for it; we record the version you accepted and when.`,
        ],
      },
      {
        heading: "What is confidential",
        body: [
          {
            list: [
              "Task content: the text, audio, images and files in each task, and your view of them.",
              "Project material: instructions, rubrics, guidelines, examples and the answers to gold questions.",
              "Who our clients are and what their projects are about, unless they have made it public.",
              "Anything about another person that appears in a task.",
              "Information about the platform that is not public, such as how review and scoring work behind the scenes and other people's scores.",
            ],
          },
        ],
      },
      {
        heading: "What is not confidential",
        body: [
          {
            list: [
              "Information that is already public, unless it became public because someone broke this agreement.",
              "Information you already had, lawfully, before you saw it on the platform.",
              "Information you receive lawfully from someone who is free to share it.",
              `Your general skills and experience. You may also say that you work as a contributor on ${brand.name}.`,
            ],
          },
        ],
      },
      {
        heading: "What you agree to do",
        body: [
          {
            list: [
              "Use confidential information only to do the tasks assigned to you, on the platform.",
              "Do not copy, download, print, screenshot, record or photograph it.",
              "Do not paste it into any other tool or website, including AI chatbots, translation tools and search engines.",
              "Do not discuss particular tasks, projects or clients with anyone, including other contributors, in person, in group chats or on social media.",
              "Work where other people cannot see your screen or hear audio tasks.",
              "Do not try to find out who a person in a task is, or contact them.",
            ],
          },
        ],
      },
      {
        heading: "If the law requires you to disclose",
        body: [
          "If a court or authority lawfully requires you to disclose confidential information, tell us first if the law allows it, and disclose only what is required.",
        ],
      },
      {
        heading: "If something goes wrong",
        body: [
          "Tell us straight away through the contact form if confidential information is disclosed, even by mistake, or if you lose a device that is signed in to the platform. Telling us quickly lets us limit the harm.",
        ],
      },
      {
        heading: "How long it lasts",
        body: [
          "This agreement starts when you accept it and continues after you stop contributing, for as long as the information stays confidential. When you stop, delete anything you hold that contains confidential information. Under the contributor terms you should not hold any.",
        ],
      },
      {
        heading: "If the agreement is broken",
        body: [
          "We may reject the affected work, pause or remove your account and reverse pay for that work, as the contributor terms and the code of conduct allow, and we tell you the reason. A serious breach can also cause loss to us or our clients, and we or they may take legal action.",
        ],
      },
      {
        heading: "Law",
        body: ["This agreement is governed by the laws of Kenya, and Kenyan courts have jurisdiction."],
      },
    ],
    openPoints: [
      "New (D-173): the confidentiality clause in the contributor terms, expanded into its own agreement.",
      "How long the duty lasts: as long as the information stays confidential, or a fixed period after the contributor stops.",
      "Whether clients should be able to enforce it directly, and whether a client's own NDA ever replaces it for a project.",
      "Confirm that ticking a box on the platform is a valid way to accept this agreement.",
      "Confirm the wording on remedies for a serious breach.",
    ],
  },
  {
    ...legalMeta("cookies"),
    summary: `${brand.name} uses one cookie, only when you sign in. There are no analytics or advertising cookies.`,
    sections: [
      {
        heading: "The cookie we use",
        body: [
          "mezai_session: keeps you signed in. It is set only when you sign in, cannot be read by page scripts, is sent only over secure connections and to this site, and expires when you sign out, after 48 hours without activity, or after 7 days at most. It is strictly necessary, so it does not need consent.",
        ],
      },
      {
        heading: "What we do not use",
        body: [
          "No analytics, advertising, tracking or social media cookies, and no third-party cookies. Visitors who do not sign in get no cookies from us. Fonts and images are served from this site.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "If we ever add a cookie that is not strictly necessary, we will update this notice first and ask for your consent before setting it.",
        ],
      },
    ],
    openPoints: [
      "If Cloudflare Turnstile is turned on for public forms (DG-07), describe what it processes before enabling it.",
    ],
  },
];

export const legalBySlug = (slug: string) => legalDocs.find((d) => d.slug === slug);

/** Formats an ISO date as "6 November 2026". */
export const legalDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
