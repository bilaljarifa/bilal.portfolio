import appointmentEditor from '../assets/projects/transmanage/appointment-editor.webp';
import appointments from '../assets/projects/transmanage/appointments.webp';
import completedVisit from '../assets/projects/transmanage/completed-visit.webp';
import dispatchPreview from '../assets/projects/transmanage/dispatch-preview.webp';
import docksAndZones from '../assets/projects/transmanage/docks-and-zones.webp';
import driverCheckIn from '../assets/projects/transmanage/driver-check-in.webp';
import fleet from '../assets/projects/transmanage/fleet.webp';
import liveYard from '../assets/projects/transmanage/live-yard.webp';
import mobilePreview from '../assets/projects/transmanage/mobile-preview.webp';
import mobileYard from '../assets/projects/transmanage/mobile-yard.webp';
import publicShowcase from '../assets/projects/transmanage/public-showcase.webp';
import recordArrival from '../assets/projects/transmanage/record-arrival.webp';
import reports from '../assets/projects/transmanage/reports.webp';
import signIn from '../assets/projects/transmanage/sign-in.webp';
import sitesAndRoles from '../assets/projects/transmanage/sites-and-roles.webp';
import truckVisits from '../assets/projects/transmanage/truck-visits.webp';

const sections = [
  {
    id: 'transmanage-dispatch',
    en: 'Live dispatch and truck visits',
    fr: 'Affectation aux quais et visites',
    screens: [
      {
        image: dispatchPreview,
        en: ['Dispatch at a glance', 'The dock map distinguishes available, occupied, and maintenance bays. Dispatchers can assign a waiting truck directly from the queue.'],
        fr: ['Vue d’ensemble des quais', 'Le plan distingue les quais libres, occupés ou en maintenance. Les agents peuvent affecter un camion à un quai depuis la file d’attente.'],
      },
      {
        image: liveYard,
        en: ['Full live yard board', 'The full board adds long waits, late appointments, trucks ready to leave, parking capacity, and recent departures. The staff view refreshes automatically.'],
        fr: ['Tableau de bord complet', 'Le tableau affiche aussi les longues attentes, les rendez-vous en retard, les camions prêts à partir, les places de stationnement et les départs récents. La vue du personnel s’actualise automatiquement.'],
      },
      {
        image: recordArrival,
        en: ['Recording an arrival', 'Gate staff choose a carrier, select a registered truck or enter a new plate, and record a walk-in or a scheduled arrival.'],
        fr: ['Enregistrement d’une arrivée', 'Les agents choisissent le transporteur, sélectionnent un camion enregistré ou saisissent une nouvelle plaque, puis enregistrent une arrivée avec ou sans rendez-vous.'],
      },
      {
        image: truckVisits,
        en: ['Truck visit history', 'Staff can search visits by plate or carrier, filter by status, and open a record to see its dock, timing, and history.'],
        fr: ['Historique des visites', 'Les agents peuvent rechercher une visite par plaque ou transporteur, filtrer par statut et ouvrir une fiche pour consulter le quai, les horaires et l’historique.'],
      },
      {
        image: completedVisit,
        en: ['Completed visit and audit trail', 'The timeline records arrival, check-in, dock assignment, unloading, and departure. The activity log identifies who performed each recorded action.'],
        fr: ['Visite terminée et journal d’activité', 'La chronologie retrace l’arrivée, l’enregistrement, l’affectation au quai, le déchargement et le départ. Le journal indique qui a effectué chaque action enregistrée.'],
      },
      {
        image: mobileYard,
        thumbnail: mobilePreview,
        en: ['Mobile yard board', 'On a phone, the dock map reflows and waiting trucks appear as cards. Staff can read a plate, review its wait, and navigate to details without scrolling sideways.'],
        fr: ['Tableau de bord sur mobile', 'Sur téléphone, les quais se réorganisent et les camions en attente s’affichent sous forme de fiches. On peut lire la plaque, vérifier l’attente et ouvrir les détails sans défilement horizontal.'],
      },
    ],
  },
  {
    id: 'transmanage-appointments',
    en: 'Appointments and driver check-in',
    fr: 'Rendez-vous et enregistrement chauffeur',
    screens: [
      {
        image: appointments,
        en: ['Weekly appointment calendar', 'Staff can move between weeks, see planned arrivals by day, and filter bookings by carrier, reference, or status.'],
        fr: ['Calendrier hebdomadaire', 'Les agents peuvent parcourir les semaines, consulter les arrivées prévues par jour et filtrer les réservations par transporteur, référence ou statut.'],
      },
      {
        image: appointmentEditor,
        en: ['Appointment details', 'The booking uses the site’s local timezone and can reserve a slot before the truck is known. Staff can edit the schedule and issue a driver check-in link.'],
        fr: ['Détails d’un rendez-vous', 'La réservation utilise le fuseau horaire du site. Le créneau peut être réservé avant de connaître le camion. Les agents peuvent modifier les horaires et générer un lien d’enregistrement.'],
      },
      {
        image: driverCheckIn,
        en: ['Driver check-in via QR', 'The driver opens an expiring, single-use link and confirms arrival. A plate can be entered on arrival when the booking did not specify a truck.'],
        fr: ['Enregistrement chauffeur par QR code', 'Le chauffeur ouvre un lien temporaire à usage unique et confirme son arrivée. Il peut saisir sa plaque si aucun camion n’était renseigné dans la réservation.'],
      },
    ],
  },
  {
    id: 'transmanage-management',
    en: 'Fleet, facilities, and access',
    fr: 'Flotte, installations et accès',
    screens: [
      {
        image: fleet,
        en: ['Truck and carrier directory', 'Staff can look up carrier contacts and registered plates by company or plate number. A registered truck can be selected again on a later visit.'],
        fr: ['Annuaire des camions et transporteurs', 'Les agents peuvent retrouver les coordonnées d’un transporteur et les plaques enregistrées par entreprise ou numéro. Un camion enregistré peut être sélectionné lors d’une prochaine visite.'],
      },
      {
        image: docksAndZones,
        en: ['Yards, docks, and parking zones', 'A yard manager configures bays and zone capacity by facility. Maintenance and out-of-service bays are excluded from available dock assignments.'],
        fr: ['Cours, quais et zones de stationnement', 'Le responsable configure les quais et les capacités des zones par site. Les quais en maintenance ou hors service sont exclus de l’affectation.'],
      },
      {
        image: sitesAndRoles,
        en: ['Multi-site staff administration', 'Administrators manage sites and staff roles, assign users to facilities, and can suspend an account to revoke its active access.'],
        fr: ['Administration multi-sites', 'Les administrateurs gèrent les sites et les rôles, rattachent les agents à leur site et peuvent suspendre un compte pour retirer ses accès actifs.'],
      },
      {
        image: signIn,
        en: ['Staff sign-in', 'The private workspace requires an account. Role and site permissions determine which records and controls staff can access.'],
        fr: ['Connexion du personnel', 'L’espace privé nécessite un compte. Les droits liés au rôle et au site déterminent les dossiers et les actions accessibles au personnel.'],
      },
    ],
  },
  {
    id: 'transmanage-review',
    en: 'Reporting and public showcase',
    fr: 'Rapports et démonstration publique',
    screens: [
      {
        image: reports,
        en: ['Yard performance reports', 'Charts and tables summarize arrivals, departures, dock utilization, and turnaround from visit timestamps. Staff can filter by date, dock, or carrier and export CSV or PDF.'],
        fr: ['Rapports de performance', 'Les graphiques et tableaux synthétisent les arrivées, les départs, l’utilisation des quais et la durée des visites à partir des horodatages. Les agents peuvent filtrer par date, quai ou transporteur et exporter en CSV ou PDF.'],
      },
      {
        image: publicShowcase,
        en: ['Read-only showcase', 'The showcase runs against a separate set of fictional records. Visitors can explore its yard, visits, schedules, and reports without receiving staff permissions.'],
        fr: ['Démonstration en lecture seule', 'La démonstration utilise un jeu de données fictif séparé. Les visiteurs peuvent consulter le tableau, les visites, les rendez-vous et les rapports sans disposer des droits du personnel.'],
      },
    ],
  },
];

const overview = {
  en: {
    heading: 'TransManage walkthrough',
    instructions: 'Follow a truck from arrival to departure, then explore the tools for scheduling, managing the yard, and reporting. The screens use fictional data. Select a screenshot to enlarge it.',
    navigationLabel: 'TransManage walkthrough sections',
    fullImageLabel: 'Open full-size screenshot',
  },
  fr: {
    heading: 'Visite guidée de TransManage',
    instructions: 'Suivez un camion de son arrivée à son départ, puis explorez les outils de planification, de gestion de la cour et de reporting. Les captures utilisent des données fictives. Sélectionnez une image pour l’agrandir.',
    navigationLabel: 'Sections de la visite de TransManage',
    fullImageLabel: 'Ouvrir la capture en taille réelle',
  },
};

export function transmanageWalkthrough(language) {
  return {
    heading: overview[language].heading,
    overview: overview[language],
    groups: sections.map((section) => ({
      id: section.id,
      title: section[language],
      layout: 'screenshots',
      items: section.screens.map((screen) => {
        const [caption, description] = screen[language];
        return { image: screen.image, thumbnail: screen.thumbnail, caption, description };
      }),
    })),
  };
}
