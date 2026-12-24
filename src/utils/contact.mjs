// The one place the docs ask people to write to.
export const mailTo = ({ subject, body }) =>
  `mailto:team@turbodocx.com?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
