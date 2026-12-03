export interface SocialLink {
  id: 'github' | 'instagram' | 'linkedin' | 'email';
  label: string;
  username: string;
  url: string;
}

export interface ProfileConfig {
  initials: string;
  name: {
    ar: string;
    en: string;
  };
  title: string;
  email: string;
  available: boolean;
  /**
   * Set to '/cv.pdf' after placing your CV file inside public/cv.pdf.
   * Leave empty ('') when no CV file is attached yet.
   */
  cvUrl: string;
  socials: SocialLink[];
}

export const profileData: ProfileConfig = {
  initials: 'MM',
  name: {
    ar: 'محمود ماضي',
    en: 'Mahmoud Madi',
  },
  title: 'Full Stack Developer',
  email: 'mahmoudmady489@gmail.com',
  available: true,
  cvUrl: '',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      username: '@mahmood2221',
      url: 'https://github.com/mahmood2221',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      username: '@Ma7moud.0',
      url: 'https://instagram.com/Ma7moud.0',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      username: '',
      url: '', // Hidden automatically until a real URL is provided
    },
  ],
};
