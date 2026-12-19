import { buildOgImage } from '../lib/ogImage';

export const dynamic = 'force-static';

export const alt = 'Sachinn P — Backend & AI Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return buildOgImage();
}
