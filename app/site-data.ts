import type { SiteUiStrings } from "./site-ui";

export type { SiteUiStrings } from "./site-ui";

export type SectionTheme = "intro" | "meeting" | "parking" | "service" | "etc";

export interface SiteContact {
  namePlaceholder: string;
  phoneDisplay: string;
  phoneTel: string;
  emailDisplay: string;
  emailMailto: string;
}

export interface SiteMeta {
  campaignTitle: string;
  welcomeHeadline: string;
  headerDescription: string;
  footerCampaignLine: string;
  shareNotice: string;
  contact: SiteContact;
  ui?: SiteUiStrings;
}

export type SiteBlock =
  | {
      type: "sectionHeader";
      eyebrow?: string;
      title: string;
      titleId?: string;
    }
  | {
      type: "welcomeHero";
      headline: string;
      imageSrc?: string;
    }
  | {
      type: "statsGrid";
      items: { title: string; value: string; hint: string }[];
    }
  | { type: "quote"; text: string }
  | {
      type: "imagePlaceholder";
      variant: string;
      src?: string;
      alt: string;
      caption?: string;
      lines?: string[];
    }
  | {
      type: "heading";
      level: 2 | 3;
      text: string;
      titleId?: string;
      style?: "parkingHero";
      accent?: "emerald" | "sky";
    }
  | { type: "paragraph"; text: string; variant?: "slate" | "stone" }
  | { type: "highlight"; text: string }
  | {
      type: "addressCta";
      venueLabel: string;
      address: string;
      mapUrl: string;
      mapButtonText: string;
    }
  | {
      type: "meetingTimeCards";
      cards: {
        variant: "sky" | "indigo";
        eyebrow: string;
        timeLabel: string;
        timeDisplay: string;
        timeDatetime: string;
        description: string;
      }[];
    }
  | {
      type: "wifiBox";
      title: string;
      venueName: string;
      address: string;
      ssid: string;
      password: string;
      footnote?: string;
    }
  | {
      type: "scriptureFigure";
      reference: string;
      quote: string;
      caption: string;
    }
  | {
      type: "parkingGallery";
      badge: string;
      title: string;
      items: { label: string; src?: string }[];
    }
  | {
      type: "noticeList";
      title: string;
      items: string[];
    }
  | {
      type: "mapPlaceholder";
      badge: string;
      title: string;
      mainLabel: string;
      description: string;
      imageSrc?: string;
    }
  | {
      type: "subsection";
      title: string;
      titleId?: string;
      children: SiteBlock[];
    }
  | { type: "numberedList"; items: string[] }
  | {
      type: "restaurants";
      title: string;
      titleId?: string;
      description: string;
      items: { name: string; description: string; walk: string }[];
    };

export interface SiteSection {
  id: string;
  navLabel: string;
  theme: SectionTheme;
  blocks: SiteBlock[];
}

export interface SiteData {
  site: SiteMeta;
  sections: SiteSection[];
}
