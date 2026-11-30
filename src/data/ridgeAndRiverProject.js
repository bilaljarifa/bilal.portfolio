export const ridgeAndRiverProject = {
  link: 'https://github.com/bilaljarifa/ridge-and-river-distillery',
  demo: 'https://ridge-and-river-distillery.bushyolive128.chatgpt.site/',
  stack: ['Svelte', 'JavaScript', 'Vite', 'CSS', 'SVG'],
  en: {
    title: 'Ridge & River Distillery',
    description: 'An interactive Svelte website for a fictional Nepal-inspired distillery.',
    brief: 'I built a responsive distillery website with a separate home page and spirits collection. As visitors scroll through the collection, each spirit comes into view in its own color palette, with product photography, tasting notes, and the story behind the bottle.',
    briefPoints: [
      ['Scroll-driven collection', 'Whisky, vodka, and gin each have a dedicated route, a bottle-detail view, and a layout adapted to small screens.'],
      ['Production and distribution', 'Interactive tabs explain the production stages, and an SVG map lets visitors explore illustrative dealer routes across Nepal.'],
      ['Corporate pages', 'The site includes a brand story, company profile, sample investor documents, careers, notices, and a contact form that prepares an email draft.'],
    ],
  },
  fr: {
    title: 'Ridge & River Distillery',
    description: 'Un site interactif en Svelte pour une distillerie fictive inspirée du Népal.',
    brief: 'J’ai créé un site adaptatif avec une page d’accueil et un espace dédié à la collection. Au fil du défilement, chaque spiritueux apparaît dans sa propre palette de couleurs, accompagné de photos, de notes de dégustation et de l’histoire de la bouteille.',
    briefPoints: [
      ['Collection animée au défilement', 'Le whisky, la vodka et le gin ont chacun une page dédiée, une fiche détaillée et une mise en page adaptée aux petits écrans.'],
      ['Production et distribution', 'Des onglets interactifs présentent les étapes de production. Une carte SVG permet d’explorer des itinéraires de distribution fictifs au Népal.'],
      ['Pages institutionnelles', 'Le site présente l’histoire de la marque, le profil de l’entreprise, des exemples de documents financiers, les carrières, les avis et un formulaire qui prépare un brouillon de courriel.'],
    ],
  },
};

const screenshots = import.meta.glob('../assets/projects/ridge-and-river/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

const sections = [
  {
    id: 'ridge-site',
    en: 'Home and mobile',
    fr: 'Accueil et navigation mobile',
    screens: [
      ['home', ['Home', 'The landing page introduces the distillery and links to the separate collection.'], ['Accueil', 'La page présente la distillerie et donne accès à la collection.']],
      ['mobile-menu', ['Mobile product menu', 'The expanded Products menu provides direct access to the collection and each spirit.'], ['Menu mobile des produits', 'Le menu des produits donne accès à la collection et à chaque spiritueux.']],
      ['mobile-product', ['Gin on mobile', 'The product layout stacks the photo and details for portrait screens.'], ['Le gin sur mobile', 'La photo et les détails du produit s’affichent les uns sous les autres.']],
    ],
  },
  {
    id: 'ridge-collection',
    en: 'Spirits collection',
    fr: 'Collection de spiritueux',
    screens: [
      ['collection', ['Collection index', 'The collection has its own route and links to all three spirits.'], ['Index de la collection', 'La collection possède sa propre page et donne accès aux trois spiritueux.']],
      ['whisky', ['Ember Ridge Whisky', 'An amber palette frames the bottle and the production notes.'], ['Whisky Ember Ridge', 'Une palette ambrée accompagne la bouteille et les informations sur sa fabrication.']],
      ['vodka', ['Glacier Cut Vodka', 'The palette shifts to cool tones as the next spirit comes into view.'], ['Vodka Glacier Cut', 'La palette adopte des tons froids à l’apparition du spiritueux suivant.']],
      ['gin', ['Juniper Line Gin', 'A green palette highlights the gin and its botanicals.'], ['Gin Juniper Line', 'Une palette verte met en valeur le gin et ses ingrédients botaniques.']],
      ['bottle-details', ['Bottle details', 'A dialog gives readers a closer look at the whisky and its profile.'], ['Fiche de la bouteille', 'Une fenêtre présente le whisky et son profil en détail.']],
      ['tasting-notes', ['Tasting notes', 'Visitors can compare the flavor profiles of the three spirits.'], ['Notes de dégustation', 'Les visiteurs peuvent comparer les profils aromatiques des trois spiritueux.']],
    ],
  },
  {
    id: 'ridge-production',
    en: 'Production and distribution',
    fr: 'Production et distribution',
    screens: [
      ['production', ['Ingredients', 'The first production tab introduces the grains and botanicals.'], ['Ingrédients', 'Le premier onglet présente les céréales et les ingrédients botaniques.']],
      ['distillation', ['Distillation', 'The next tab explains the role of the still.'], ['Distillation', 'L’onglet suivant explique le rôle de l’alambic.']],
      ['maturation', ['Maturation', 'The last tab explains how the whisky develops in oak.'], ['Maturation', 'Le dernier onglet explique comment le whisky évolue en fût de chêne.']],
      ['dealer-network', ['Distribution map', 'Selecting Kathmandu highlights a route on the illustrative map of Nepal.'], ['Carte de distribution', 'La sélection de Katmandou met en évidence un trajet sur la carte illustrative du Népal.']],
    ],
  },
  {
    id: 'ridge-company',
    en: 'Company pages',
    fr: 'Pages institutionnelles',
    screens: [
      ['about', ['About the distillery', 'The brand story connects the collection to the landscapes that inspired it.'], ['À propos de la distillerie', 'L’histoire de la marque relie la collection aux paysages qui l’ont inspirée.']],
      ['company-profile', ['Company profile', 'An overview brings together the brand, its process, and its distribution.'], ['Profil de l’entreprise', 'Cette page réunit la présentation de la marque, de sa production et de sa distribution.']],
      ['investors', ['Investor relations', 'Cards organize the sample reports and governance documents.'], ['Relations investisseurs', 'Les fiches regroupent des exemples de rapports et de documents de gouvernance.']],
      ['investor-document', ['Sample annual report', 'A dedicated route displays the outline of an illustrative annual report.'], ['Exemple de rapport annuel', 'Une page dédiée présente le plan d’un rapport annuel fictif.']],
      ['careers', ['Careers', 'The careers page presents the teams and how to express interest.'], ['Carrières', 'La page présente les équipes et indique comment faire part de son intérêt.']],
      ['contact', ['Contact draft', 'The contact form validates the fields and prepares an email draft.'], ['Brouillon de contact', 'Le formulaire vérifie les champs et prépare un brouillon de courriel.']],
      ['notices', ['Notices', 'A dedicated page gathers the site’s announcements.'], ['Avis', 'Une page dédiée regroupe les annonces du site.']],
    ],
  },
];

const overview = {
  en: {
    heading: 'Ridge & River walkthrough',
    instructions: 'Explore the live demo’s desktop and mobile screens. Select any screenshot to enlarge it.',
    navigationLabel: 'Ridge & River walkthrough sections',
    fullImageLabel: 'Open full-size screenshot',
  },
  fr: {
    heading: 'Visite guidée de Ridge & River',
    instructions: 'Explorez les écrans de la démonstration sur ordinateur et sur mobile. Sélectionnez une capture pour l’agrandir.',
    navigationLabel: 'Sections de la visite de Ridge & River',
    fullImageLabel: 'Ouvrir la capture en taille réelle',
  },
};

export function ridgeAndRiverWalkthrough(language) {
  return {
    heading: overview[language].heading,
    overview: overview[language],
    groups: sections.map(({ id, screens, ...titles }) => ({
      id,
      title: titles[language],
      layout: 'screenshots',
      items: screens.map(([file, english, french]) => {
        const [caption, description] = language === 'fr' ? french : english;
        return {
          image: screenshots[`../assets/projects/ridge-and-river/${file}.webp`],
          caption,
          description,
        };
      }),
    })),
  };
}
