/* ============================================================
   PROJECTS
   ------------------------------------------------------------
   To add a project:
   1. Put its cover image in src/assets/ (any size; a 16:10 or 4:3
      landscape screenshot at 1600px+ wide looks best).
   2. Import it below and add an object to `projects`.
   3. Order matters: the list renders top to bottom.
   4. Optional: add a small share image as public/og/<slug>.jpg
      (under ~300 KB) for WhatsApp and LinkedIn link previews.

   Fields (only slug, name, summary and cover are required):
     slug        url part: /project/<slug>
     name        project name
     summary     one sentence shown on cards (keep under ~110 chars)
     category    e.g. 'Web app', 'Mobile app', 'Website', 'E-commerce'
     year        e.g. '2025'
     role        e.g. 'Design and full-stack build'
     cover       imported image
     liveUrl     link to the live product
     repoUrl     link to the source code
     stack       ['React', 'Node.js', ...]
     description array of paragraphs for the detail page
     gallery     extra screenshots (imported images) for the detail page
     featured    true to show on the home page
   ============================================================ */

import Dashboard from '../dashboard.png';
import Anivad from '../anivad.png';
import Linafri from '../linafri.png';
import Rydexo from '../rydexo.png';
import Ufeja from '../ufeja.png';
import Schoolflo from '../schoolflo.png';
import Momenta from '../Momenta.png';
import SimiPay from '../SimiPay.png';
import SimiCare from '../SimiCare.png';

export const projects = [
  {
    slug: 'Stafflo',
    name: 'Stafflo',
    summary:
      'Staff management and HR system for attendance, leave, payroll, tasks and support tickets.',
    category: 'Web app',
    year: '2026',
    cover: Dashboard,
    liveUrl: 'https://stafflo.vercel.app/',
    stack: [
      'React 19',
      'TanStack Query',
      'Tailwind CSS',
      'Node.js',
      'Express 5',
      'MongoDB',
      'Zod',
    ],
    description: [
      'Stafflo is the internal staff portal for StarTech One, being upgraded into a full HR system. Staff clock in with their location against an attendance window set in Lagos time, apply for leave and raise support tickets. Admins and team leads manage departments, assign tasks and review requests.',
      'Payroll is calculated from each month’s records and keeps a snapshot of every deduction, so a payslip always explains itself. Approving leave turns past absences into leave and reverses their penalties, unless that month’s payroll has already been generated.',
      'The upgrade began with a security and bug audit: every staff member can now reach only their own records, every write is validated, and the money and attendance rules are covered by automated tests.',
    ],
    testLogins: [
      { role: 'Team lead', email: 'teamlead@stafflo.test', password: 'cILXkmmZMGUA-64' },
      { role: 'Staff', email: 'staff@stafflo.test', password: 'SI1LDG6KYTY2-85' },
      { role: 'SIWES intern', email: 'intern@stafflo.test', password: 'UByz5SxC5KaX-76' },
    ],
    featured: true,
  },
  {
    slug: 'anivad',
    name: 'Anivad',
    summary:
      'Encrypted web vault for developer .env files and personal documents. Files are encrypted before upload.',
    category: 'Web app',
    year: '2026',
    cover: Anivad,
    liveUrl: 'https://anivad.onrender.com/',
    stack: [
      'React 19',
      'TypeScript',
      'Vite PWA',
      'Express 5',
      'MongoDB',
      'Web Crypto',
      'Playwright',
    ],
    description: [
      'Anivad is a private, installable vault for developer .env files and personal documents. Everything is encrypted in the browser with AES-256-GCM before it is uploaded, so the server and file storage only ever hold ciphertext.',
      'Signing in and unlocking are separate steps. You sign in with a passkey, or a password and an authenticator app, then unlock the vault with a passphrase the server never sees. The key is derived with Argon2id in a background worker, and an offline recovery key replaces any server-side reset.',
      'The built-in .env editor keeps comments, order and quoting exactly as written, and hides values until you reveal them. The production build is tested end to end in Chromium, Firefox and WebKit.',
    ],
    featured: true,
  },
  {
    slug: 'rydexo',
    name: 'Rydexo',
    summary:
      'Luxury car rental platform with live availability, daily pricing and online booking.',
    category: 'Web app',
    cover: Rydexo,
    liveUrl: 'https://rydexo.vercel.app/',
    description: [
      'Rydexo is a booking platform for luxury car rentals. Customers browse the fleet, compare specifications and features, see the daily rate, and reserve a car for their dates with pick-up and return details.',
      'Behind it, the team manages the fleet and availability, so customers only book cars that are free for the dates they choose.',
    ],
    featured: true,
  },
  // {
  //   slug: 'ufeja',
  //   name: 'Ufeja Market',
  //   summary:
  //     'Travel and local business platform: flight and hotel search, a business directory and affiliate payouts.',
  //   category: 'Web app',
  //   year: '2026',
  //   cover: Ufeja,
  //   liveUrl: 'https://www.ufeja.ng',
  //   stack: [
  //     'React 18',
  //     'Vite',
  //     'Tailwind CSS',
  //     'Node.js',
  //     'Express',
  //     'MongoDB',
  //     'Cloudinary',
  //   ],
  //   description: [
  //     'Ufeja combines flight and hotel search with a directory of local businesses, built around an affiliate programme: partners share a link, every referred booking earns a commission recorded at the time of booking, and admins approve and pay out.',
  //     'Bookings go through saved checkout quotes that hold their price for 15 minutes. Admins set markup rules by booking type and currency, each change is versioned, and existing quotes keep the price they were given.',
  //     'Accounts support email or Google sign-in with silent session refresh, and travel suppliers sit behind one swappable provider interface, so live airline and hotel APIs can replace the test provider without touching the rest of the app.',
  //   ],
  //   featured: true,
  // },
  {
    slug: 'linafri',
    name: 'Linafri',
    summary:
      'Service-apartment marketplace for Lagos and Abuja, connecting guests with verified hosts.',
    category: 'Web app',
    year: '2026',
    liveUrl: 'https://linafri.onrender.com',
    cover: Linafri,
    stack: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS 4',
      'Prisma',
      'PostgreSQL',
      'Better Auth',
      'Leaflet',
    ],
    description: [
      'Linafri is a marketplace for short and medium stays in service apartments in Lagos and Abuja. Guests search listings on a map, see the full price before they book, confirm availability and pay online.',
      'Hosts apply to join, and admins review each application before the host can publish listings. Hosts then manage their apartments, availability and booking requests from their own dashboard.',
      'It is built on the Next.js App Router with strict TypeScript, server-side validation and email-verified accounts, with availability checked on the server to prevent double bookings.',
    ],
    featured: true,
  },
  {
    slug: 'simipay',
    name: 'SimiPay',
    summary:
      'Mobile spending tracker for managing money, setting financial goals and tracking progress.',
    category: 'Mobile app',
    cover: SimiPay,
    description: [
      'SimiPay helps people see where their money goes. Users record their spending, set financial goals and follow their progress towards them from a simple mobile interface.',
    ],
    featured: true,
  },
  {
    slug: 'schoolflo',
    name: 'Schoolflo',
    summary:
      'School management portal for results, attendance, fees, assignments and timetables across four roles.',
    category: 'Web app',
    year: '2026',
    cover: Schoolflo,
    liveUrl: 'https://schoolflo.vercel.app/',
    stack: [
      'React',
      'Vite',
      'Zustand',
      'SCSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Paystack',
    ],
    description: [
      'Schoolflo is a school management portal for Nigerian secondary schools, with separate experiences for admins, teachers, students and parents. It covers results, attendance, fees, assignments, the library and timetables.',
      'Results use a five-part score (two continuous assessments, class work, project and exam), weighted GPA and class ranking. Term reports carry earlier terms forward, and report cards, leaving certificates and admission letters are generated as PDFs.',
      'Parents pay fees online through Paystack or Flutterwave, announcements go out by email and SMS, and admins can import student and teacher accounts in bulk from a spreadsheet.',
    ],
  },
  {
    slug: 'momenta',
    name: 'Momenta',
    summary:
      'One photo a day, turned into weekly, monthly and yearly moments. No account needed.',
    category: 'Mobile app',
    year: '2026',
    cover: Momenta,
    stack: [
      'React Native',
      'Expo',
      'Expo Router',
      'NativeWind',
      'AsyncStorage',
    ],
    description: [
      'Momenta asks for one meaningful photo each day and turns the collection into weekly, monthly and yearly moments, organised purely by date.',
      'It is local-first: there is no account and no server, and photos stay on the phone. A daily reminder helps keep the habit going.',
    ],
  },
  {
    slug: 'simicare',
    name: 'SimiCare',
    summary:
      'Medication reminder app with dose schedules for morning, afternoon and night.',
    category: 'Mobile app',
    cover: SimiCare,
    description: [
      'SimiCare helps people take their medication on time. Users add each medicine with its strength, category and form (tablet, capsule, syringe or drops), then choose morning, afternoon or night doses with the quantity for each.',
      'Every medication gets its own reminder schedule, colour and notes, such as “take after meals”.',
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
