const byWinonaImages = `${import.meta.env.BASE_URL}img/bywinona/`

export const portfolioProjects = [
  {
    id: 'winona',
    title: 'ByWinona',
    description: [
      'Frontend engineer for a production telehealth platform serving the U.S. market. Built and maintained patient onboarding, account and treatment experiences, internal dashboards, chat features, and the marketing site while contributing to frontend architecture, API integrations, code review, and releases.',
    ],
    url: 'https://bywinona.com',
    image: `${byWinonaImages}dashboard.png`,
    gallery: [
      {
        image: `${byWinonaImages}marketing.png`,
        alt: 'ByWinona marketing homepage',
        caption: "ByWinona — The telehealth platform I've worked on since 2020, primarily developing its patient-facing applications and internal tools.",
      },
      {
        image: `${byWinonaImages}onboarding.png`,
        alt: 'Winona onboarding form with symptom options',
        caption: 'Patient Onboarding: Re-architected hardcoded onboarding flows into reusable, API-driven Vue components. Screenshot uses test data.',
      },
      {
        image: `${byWinonaImages}dashboard.png`,
        alt: 'Winona patient dashboard showing a treatment timeline',
        caption: 'Patient Dashboard — Built and maintained the patient portal, including treatment tracking, messaging, account features, and ongoing care.',
      },
      {
        image: `${byWinonaImages}messaging.png`,
        alt: 'Winona patient messaging screen with a test conversation',
        caption: 'Patient Messaging — Built separate chat experiences connecting patients with physicians and the patient care team.',
      },
    ],
  },
]

export const archivedProjects = [
  {
    id: 'infiniscan',
    title: 'Infiniscan',
    description: [
      "A web application as a proof of concept for a milktea shop's point of sale system.",
      'Built with Vue.js+Vuetify, with an Express.js and MongoDB backend. Primarily a solo project, this was done for my thesis in college.',
      'Features include a dynamic menu system, order management, and sales reporting. Also includes a QR scanner for order pickup verification.',
    ],
    image: 'img/infiniscan.jpg',
    github: 'https://github.com/kenbot5000/infiniscan',
  },
  {
    id: 'greenit',
    title: 'Greenit',
    description: [
      'A simple mockup website for a fictional Reddit clone as a demo of my frontend skills.',
      'Built with Vue and Vuetify.',
    ],
    image: 'img/greenit.jpg',
    github: 'https://github.com/kenbot5000/reddit-clone',
  },
]
