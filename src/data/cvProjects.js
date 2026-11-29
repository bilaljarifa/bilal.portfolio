export const cvProjects = {
  optiport: {
    link: 'https://github.com/bilaljarifa/otiport',
    stack: ['TypeScript', 'React', 'Python', 'FastAPI'],
    en: {
      title: 'OPTIPORT',
      description: 'My 2026 final-year project at Université Internationale de Rabat (UIR) for ETF portfolio analysis, forecasting, and simulated trading.',
      brief: 'I built OPTIPORT as my 2026 final-year project at Université Internationale de Rabat (UIR). It lets users analyze ETF portfolios and test strategies through simulated trading. A React and TypeScript interface connects to a Python backend built with FastAPI.',
      briefPoints: [
        ['Forecasting and news analysis', 'Implemented LSTM models for 22-day return forecasts and FinBERT to analyze sentiment in financial news.'],
        ['Portfolio optimization and risk', 'Integrated mean–variance portfolio optimization with MPT and SLSQP, with risk measures including VaR, CVaR, and beta.'],
        ['Strategy evaluation', 'Built paper trading and walk-forward backtesting to test portfolio strategies.'],
      ],
    },
    fr: {
      title: 'OPTIPORT',
      description: 'Mon projet de fin d’études 2026 à l’Université Internationale de Rabat (UIR), consacré à l’analyse de portefeuilles ETF, à la prévision et au trading simulé.',
      brief: 'J’ai développé OPTIPORT dans le cadre de mon projet de fin d’études 2026 à l’Université Internationale de Rabat (UIR). La plateforme permet d’analyser des portefeuilles ETF et de tester des stratégies de trading en simulation. L’interface React et TypeScript communique avec un backend Python développé avec FastAPI.',
      briefPoints: [
        ['Prévision et analyse de l’actualité', 'J’ai implémenté des modèles LSTM pour les prévisions de rendement à 22 jours et utilisé FinBERT pour analyser le sentiment des actualités financières.'],
        ['Optimisation et mesure des risques', 'J’ai intégré l’optimisation moyenne-variance avec MPT et SLSQP et les mesures de risque VaR, CVaR et bêta.'],
        ['Évaluation des stratégies', 'J’ai développé le trading simulé et le backtesting walk-forward pour évaluer les stratégies de portefeuille.'],
      ],
    },
  },
  transmanage: {
    link: 'https://github.com/bilaljarifa/TransManage',
    stack: ['PHP', 'Laravel', 'MariaDB', 'Blade', 'Alpine.js', 'Docker'],
    en: {
      title: 'TransManage',
      description: 'A multi-site truck yard management application covering check-in, dock dispatch, and turnaround reporting.',
      brief: 'I built TransManage to help gate staff and yard dispatchers follow a truck from arrival to departure. A live dock board, appointment calendar, and visit history bring scheduling and day-to-day yard operations into the same workspace.',
      briefPoints: [
        ['Dock assignments', 'Database transactions and unique constraints prevent two active visits from claiming the same dock, and reject stale dispatch actions.'],
        ['Driver and staff access', 'Drivers check in through expiring, single-use QR links. Staff permissions are scoped to a site, and administrators can suspend access.'],
        ['Reporting and deployment', 'Visit timestamps feed dock utilization and turnaround reports with CSV and PDF exports. The application has separate configurations for a private pilot and a read-only showcase.'],
      ],
    },
    fr: {
      title: 'TransManage',
      description: 'Une application multi-sites pour gérer les arrivées de camions, l’affectation aux quais et la durée des visites.',
      brief: 'J’ai développé TransManage pour aider les agents d’accueil et les responsables de cour à suivre un camion de son arrivée à son départ. Le tableau des quais, le calendrier et l’historique des visites réunissent la planification et les opérations quotidiennes dans un même espace.',
      briefPoints: [
        ['Affectation des quais', 'Les transactions et contraintes d’unicité empêchent deux visites actives d’occuper le même quai et bloquent les affectations devenues obsolètes.'],
        ['Accès des chauffeurs et du personnel', 'Les chauffeurs utilisent un lien QR temporaire à usage unique. Les accès du personnel sont limités par site et peuvent être suspendus par un administrateur.'],
        ['Rapports et déploiement', 'Les horodatages alimentent les rapports d’utilisation des quais et de durée des visites, exportables en CSV et PDF. Le projet prévoit des configurations séparées pour le pilote privé et la démonstration en lecture seule.'],
      ],
    },
  },
};
