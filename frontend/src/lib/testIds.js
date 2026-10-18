// Centralized test-id registry for QA & testing-agent automation
export const TID = {
    nav: {
        root: "nav-root",
        logo: "nav-logo",
        link: (slug) => `nav-link-${slug}`,
        cta: "nav-cta",
        menuToggle: "nav-menu-toggle",
        mobileMenu: "nav-mobile-menu",
    },
    hero: {
        root: "hero-section",
        eyebrow: "hero-eyebrow",
        headline: "hero-headline",
        sub: "hero-sub",
        ctaPrimary: "hero-cta-primary",
        ctaSecondary: "hero-cta-secondary",
        scrollHint: "hero-scroll-hint",
    },
    about: {
        root: "about-section",
        quote: "about-quote",
        body: "about-body",
        meta: (k) => `about-meta-${k}`,
    },
    skills: {
        root: "skills-section",
        item: (k) => `skill-item-${k}`,
        marquee: "skills-marquee",
    },
    projects: {
        root: "projects-section",
        card: (i) => `project-card-${i}`,
        cardLink: (i) => `project-card-link-${i}`,
        viewAll: "projects-view-all",
    },
    hackathons: {
        root: "hackathons-section",
        row: (i) => `hackathon-row-${i}`,
        details: (i) => `hackathon-details-${i}`,
        link: (i) => `hackathon-link-${i}`,
    },
    experience: {
        root: "experience-section",
        row: (i) => `experience-row-${i}`,
        link: (i) => `experience-link-${i}`,
    },
    contact: {
        root: "contact-section",
        form: "contact-form",
        nameInput: "contact-input-name",
        emailInput: "contact-input-email",
        messageInput: "contact-input-message",
        submit: "contact-submit",
        emailLink: "contact-email-link",
    },
    footer: {
        root: "footer-section",
        social: (k) => `footer-social-${k}`,
        backToTop: "footer-back-to-top",
    },
};
