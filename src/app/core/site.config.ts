export interface Project {
  title: string;
  summary: string;
  stack: string[];
  thumb: string;
  live: string;
  code: string;
}
export interface Article { tag: string; read: string; title: string; subtitle: string; url: string; }
export interface Social { label: string; url: string; }

export const SITE = {
  name: 'Joydip Paul',
  role: 'Frontend Engineer / Team Lead',
  location: 'Sylhet, Bangladesh',
  coords: '24.8949° N, 91.8687° E',
  timeZone: 'Asia/Dhaka',
  email: 'joydippaul72@gmail.com',
  contact: {
    // After activating FormSubmit you may replace this with the random alias it gives you.
    endpointId: 'joydippaul72@gmail.com',
  },
  scene: { style: 'liquid' as 'liquid' | 'wireframe' | 'particles', motion: 1 },
  socials: [
    { label: 'GitHub', url: 'https://github.com/Joydip-Paul' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/joydip-paul-90b447190/' },
    { label: 'CodePen', url: 'https://codepen.io/joydippaul9' },
    { label: 'Dev.to', url: 'https://dev.to/joydippaul' },
    { label: 'Stack Overflow', url: 'https://stackoverflow.com/users/12241962/joydip-paul' },
    { label: 'YouTube', url: 'https://www.youtube.com/@weblearner9761' },
  ] satisfies Social[],
  projects: [
    {
      title: 'Bite & Blend',
      summary: 'Restaurant ordering experience — browse, cart and order fresh food & drinks.',
      stack: ['Angular 20', 'SCSS'],
      thumb: 'images/bite-blend.png',
      live: 'https://biteandblend.com/',
      code: 'https://github.com/Joydip-Paul/Bite-and-Blend',
    },
    {
      title: 'Khanapina',
      summary: 'Restaurant template with menu, meals, cart and table booking.',
      stack: ['Angular', 'SCSS', 'Bootstrap'],
      thumb: 'images/khanapina.png',
      live: 'https://khanapina-bd.netlify.app',
      code: 'https://github.com/Joydip-Paul/khanapina',
    },
    {
      title: 'Manate',
      summary: 'Admin dashboard kit — tables, charts, modals and forms.',
      stack: ['Angular', 'NG-Zorro', 'ApexCharts', 'ngx-charts'],
      thumb: 'images/manate.png',
      live: 'https://manate-jd.netlify.app/',
      code: 'https://github.com/Joydip-Paul/Dashboard-CRM',
    },
    {
      title: 'Gitagram',
      summary: 'Gita verses with meaning, Sanskrit learning and Bangla translation.',
      stack: ['Angular', 'SCSS', 'JSON'],
      thumb: 'images/gitagram.png',
      live: 'https://gitagram.netlify.app/',
      code: 'https://github.com/Joydip-Paul/Gitagram',
    },
  ] satisfies Project[],
  articles: [
    { tag: 'Angular', read: '07 min', title: 'Angular Signals with real examples', subtitle: 'Understanding Angular Signals with Real Examples (বাংলায় সহজভাবে)', url: 'https://dev.to/joydippaul/understanding-angular-signals-with-real-examples-baanlaayy-shjbhaabe-4p5g' },
    { tag: 'SCSS', read: '06 min', title: 'Custom breakpoints for responsive design', subtitle: 'Creating custom SCSS breakpoints for responsive design', url: 'https://dev.to/joydippaul/creating-custom-scss-breakpoints-for-responsive-design-4njd' },
    { tag: 'CSS Architecture', read: '04 min', title: 'BEM methodology without the mystery', subtitle: 'বেম পদ্ধতি (BEM methodology)', url: 'https://dev.to/joydippaul/bem-pddhti-bem-methodology-26e3' },
    { tag: 'JavaScript', read: '05 min', title: 'Linear Search, explained simply', subtitle: 'লিনিয়ার সার্চ (Linear Search) ইন জাভাস্ক্রিপ্ট', url: 'https://dev.to/joydippaul/liniyyaar-saarc-linear-search-in-jaabhaaskriptt-4gb3' },
  ] satisfies Article[],
};
