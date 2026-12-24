import { createContext } from 'react';

// On a phone, "On this page" sits under the title: ApiItem/Layout says when a page has one and
// Heading draws it there. The stock layout draws it above the title, so its copy is empty.
export const ContentsUnderTitle = createContext(false);

export default function NoContentsAboveTitle() {
  return null;
}
