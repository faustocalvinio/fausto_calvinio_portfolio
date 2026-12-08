interface ManualSelection {
  mode: 'manual';
  slugs: readonly string[];
}

interface FeaturedSelection {
  mode: 'featured';
  limit: number;
}

interface SelectedWorksConfig {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  selection: ManualSelection | FeaturedSelection;
  stackLimit: number;
  ctaLabel: string;
}

export const selectedWorksConfig: SelectedWorksConfig = {
  id: 'proyectos',
  eyebrow: 'Trabajos seleccionados',
  title: 'Los productos que construyo en Hanexa',
  description:
    'Desarrollo tres productos para equipos que atienden consultas, gestionan beneficios o administran un campo. Podés probar Puntos con datos de ejemplo y explorar recorridos simulados del CRM y de Rural.',
  selection: {
    mode: 'manual',
    slugs: [
      'hanexa-crm',
      'hanexa-puntos',
      'hanexa-rural',
      'plataforma-multi-rubro-agentes',
    ],
  },
  stackLimit: 5,
  ctaLabel: 'Ver caso',
};
