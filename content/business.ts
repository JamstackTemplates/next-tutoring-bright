// Shared business details. Page-specific copy lives in each route's app/**/page.tsx;
// this file holds values reused across pages, metadata and structured data.
import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

export const centreName = config.name;
export const centreDescription = config.description;
export const headline: string = "Lightbulb moments, every week.";
export const introduction: string =
  "Small-group and one-to-one tutoring from Prep to VCE, right opposite the State Library. Patient tutors, clear progress, and a learner who walks out a little taller.";
export const publicEmail = "hello@next-tutoring-bright.jamstacks.net";
export const publicPhone: string = "(03) 5550 1287";
export const mapAddress: string = "Level 1, 311 Swanston Street, Melbourne, VIC 3000, AU";
export const addressLandmark: string = "opposite the State Library Victoria";
export const addressDirections: string =
  "Melbourne Central station is a two-minute walk; trams along Swanston Street stop at the State Library. Come up the stairs or the lift beside the bookshop.";
export const openingSchedule: string = "Mo-Th 15:30–20:30; Fr 15:30–18:30; Sa 08:30–15:00";
export const openingHours: OpeningHours[] = parseOpeningHours(openingSchedule);

export interface Business {
  /** Public display name; sourced from site.config.json's name. */
  name: string;
  /** Short description sourced from site.config.json's description. */
  description: string;
  /** Hero headline for the home page. */
  tagline: string;
  /** Plain-text introduction used on the homepage and structured data. */
  introduction: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public number as displayed; blank hides it. */
  phone: string;
  /** Full formatted postal address for display and maps; blank hides map and address blocks. */
  address: string;
  /** Optional nearby public landmark that helps visitors find the door. */
  landmark: string;
  /** Optional directions shown on Home and Contact. */
  directions: string;
  /** Centre hours, Monday to Sunday. Same-day intervals only (empty hides hours). */
  hours: OpeningHours[];
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or confirmed-place promises: everything is an enquiry. */
    introduction: string;
    /** Suggestions for the message text, not additional form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: centreName,
  description: centreDescription,
  tagline: headline,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  address: mapAddress,
  landmark: addressLandmark,
  directions: addressDirections,
  hours: openingHours,
  enquiries: {
    title: 'Ask us anything',
    introduction:
      'Ask about a free learning check, a place in a class, the waitlist or one-to-one times. We reply within one school day to arrange a time; nothing is booked until we do.',
    usefulToInclude: [
      'Your learner’s first name and year level',
      'The subject or subjects',
      'What’s going well, and what’s tricky',
      'Preferred days and times',
      'Whether you’re asking about a group class, one-to-one or the learning check',
    ],
  },
};

/** One-line postal address for maps and display. */
export function addressLine(address: string = business.address): string {
  return address;
}

/** Digits-only phone for tel: links. */
export function phoneHref(phone: string = business.phone): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
