/**
 * Images for projects, keyed by slug. Files live in `public/images/`.
 *
 * A slug that is not listed here simply renders without an image, so adding a
 * project without a screenshot is fine. Adding a slug here with a path that
 * does not exist is caught by `npm run check:content`.
 */
export const projectImages: Record<string, string> = {
  buildlayout: '/images/buildlayout.jpg',
  clinicflow: '/images/clinicflow.jpg',
  devpass: '/images/devpass.jpg',
  formivo: '/images/formivo.png',
  mealmint: '/images/mealmint.png',
  'paste-link-pro': '/images/paste-link-pro.png',
  prompraudit: '/images/promptaudit.jpg',
  quizspark: '/images/quizspark.jpg',
  slik: '/images/slik.png',
  telecloud: '/images/telecloud.jpg',
  'web-template-hub': '/images/web-template-hub.jpg',
}

export const projectImageDimensions: Record<
  string,
  { width: number; height: number }
> = {
  buildlayout: { width: 1024, height: 765 },
  clinicflow: { width: 1024, height: 765 },
  devpass: { width: 1024, height: 765 },
  formivo: { width: 1534, height: 768 },
  mealmint: { width: 1826, height: 899 },
  'paste-link-pro': { width: 1902, height: 945 },
  prompraudit: { width: 1024, height: 765 },
  quizspark: { width: 1024, height: 765 },
  slik: { width: 1643, height: 951 },
  telecloud: { width: 1024, height: 765 },
  'web-template-hub': { width: 1024, height: 765 },
}

export function projectImageDetailsFor(slug: string) {
  const src = projectImages[slug]
  const dimensions = projectImageDimensions[slug]
  return src && dimensions ? { src, ...dimensions } : null
}
