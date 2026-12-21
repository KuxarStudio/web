// Cursos de /training/. Un curso nuevo = una entrada aquí. El juego en sí no lo construye
// Astro: lo copia el despliegue en /training/<slug>/ y /training/en/<slug>/ (docs/training.md).
import type { Lang } from '../i18n';

export interface Course { slug: string; title: string; kind: string; description: string; note: string }

export const courses: Record<Lang, Course[]> = {
  es: [
    {
      slug: 'ai-engineer',
      title: 'AI Engineer Quest',
      kind: 'RPG de aprendizaje',
      description: 'El camino de AI Engineer. Solo ganas experiencia con cosas que has construido de verdad: un repositorio, una web publicada, un chatbot que cualquiera puede usar. Entre misión y misión, mazmorras de repaso para no olvidar lo aprendido.',
      note: 'Para empezar no necesitas cuenta.',
    },
  ],
  en: [
    {
      slug: 'ai-engineer',
      title: 'AI Engineer Quest',
      kind: 'Learning RPG',
      description: 'The AI Engineer path. You only earn experience for things you have really built: a repository, a published website, a chatbot anyone can use. Between missions, review dungeons help you keep what you learned.',
      note: 'No account needed to start.',
    },
  ],
};

export const coursePath = (slug: string, lang: Lang) => (lang === 'en' ? `/training/en/${slug}/` : `/training/${slug}/`);
