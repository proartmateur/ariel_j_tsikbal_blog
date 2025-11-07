export interface SiteConfig {
  title: string;
  description: string;
  author: {
    name: string;
    bio: string;
    avatar?: string;
  };
  social: {
    github?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    itchio?: string;
    discord?: string;
    email?: string;
  };
  siteUrl: string;
}

export const config: SiteConfig = {
  title: "Rünoma Devlog",
  description: "A blog exploring the intersection of emotions, game design as art and reach dreams",
  author: {
    name: "Enrique Nieto",
    bio: "Person, designer, software engineer and explorer of internal emotions and dreams.",
    // avatar: "/images/avatar.jpg" // Uncomment and add your avatar image to public/images/
  },
  social: {
    //github: "https://github.com/proartmateur",
    twitter: "https://twitter.com/bipoxugames",
    linkedin: "https://linkedin.com/in/enrique-nieto-martinez-b850b59a",
    itchio: "https://proartmateur.itch.io",
    discord: "https://discord.gg/BxEn4mQV",
    email: "enrique.nieto@enrique-nieto.com",
  },
  siteUrl: "https://runoma.enrique-nieto.com"
};

// Export constants for SEO component
export const SITE_TITLE = config.title;
export const SITE_DESCRIPTION = config.description;