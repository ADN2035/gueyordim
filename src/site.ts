import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;

export const TITRE = 'Guèyordim';
export const SLOGAN = 'Bâtissez votre machine de travail';
export const COURRIEL = 'gueyordim2020@gmail.com';
export const PAR_PAGE = 2; // comme sur l'ancien site

export const MENU = [
  { nom: 'Débuter ici', lien: '/' },
  { nom: 'Blog', lien: '/blog/' },
  { nom: 'Livre', lien: '/livre/' },
  { nom: 'Qui suis-je ?', lien: '/nous-suivre/' },
  { nom: 'Contact', lien: '/contact/' },
  { nom: 'Ebook Gratuit', lien: '/ebook-gratuit/' },
];

export const CATEGORIES: Record<string, string> = {
  'astuces-pour-lecole': "Astuces Pour l'école",
  'efficacite-personnelle': 'Efficacité personnelle',
  intelligence: 'Intelligence',
  orientation: 'Orientation',
  'theorie-de-lapprentissage': "Théorie de l'apprentissage",
  uncategorized: 'Non classé',
};

export const ETIQUETTES: Record<string, string> = {
  ikigai: 'Ikigaï',
  'nouvel-an': 'Nouvel an',
  objectifs: 'Objectifs',
  resolution: 'Résolution',
  systeme: 'Système',
};

const fuseau = { timeZone: 'Africa/Douala' } as const;

export const dateLongue = (d: Date) => d.toLocaleDateString('fr-FR', { ...fuseau, day: 'numeric', month: 'long', year: 'numeric' }).replace(/^1 /, '1er ');

/** Adresse d'origine de l'article : /2021/07/08/comment-mesurer-…/ */
export const lien = (a: Article) => {
  const [an, mois, jour] = a.data.date.toLocaleDateString('en-CA', fuseau).split('-');
  return `/${an}/${mois}/${jour}/${a.data.adresse}/`;
};

/** Tous les articles, du plus récent au plus ancien. */
export const articles = async () => (await getCollection('articles')).sort((a, b) => +b.data.date - +a.data.date);

/** Les premiers mots du texte, pour les listes. */
export const extrait = (a: Article, mots = 55) => {
  const texte = (a.body ?? '')
    .replace(/<figcaption[\s\S]*?<\/figcaption>/g, ' ')
    .replace(/<p[^>]*aria-hidden[\s\S]*?<\/p>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_#>`]/g, '')
    .replace(/&nbsp;/g, '\u00a0').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x?\w+;/g, ' ').replace(/&amp;/g, '&')
    .trim().split(/[ \n\t]+/);
  return texte.slice(0, mots).join(' ') + (texte.length > mots ? '…' : '');
};

const textes = import.meta.glob<string>('./commentaires/*.html', { query: '?raw', import: 'default', eager: true });
export const commentaires = (a: Article) => {
  const html = textes[`./commentaires/${a.data.adresse}.html`] ?? '';
  return { html, nombre: html.split('<li id="comment-').length - 1 };
};

/** Découpe une liste en pages et donne les chemins pour getStaticPaths. */
export const enPages = (liste: Article[], racine: string, params: Record<string, string> = {}, props: Record<string, unknown> = {}) => {
  const total = Math.max(1, Math.ceil(liste.length / PAR_PAGE));
  return Array.from({ length: total }, (_, i) => ({
    params: { ...params, page: i ? `page/${i + 1}` : undefined },
    props: { ...props, racine, page: i + 1, total, liste: liste.slice(i * PAR_PAGE, (i + 1) * PAR_PAGE) },
  }));
};
