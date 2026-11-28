export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  publishedAt?: string;
  year: string;
  excerpt: string;
  featured?: boolean;
  archived?: boolean;
  author?: string;
  content?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  originalPublication?: string;
};
