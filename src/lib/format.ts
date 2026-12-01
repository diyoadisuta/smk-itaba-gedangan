import sanitizeHtml from 'sanitize-html';

/** Teks kaya terbatas: hanya mengizinkan <br>, <em>, <strong>, <b>, <i>, <u>, <small>, <a href>. */
export function rich(html: string | null | undefined): string {
  if (!html) return '';
  return sanitizeHtml(html, {
    allowedTags: ['br', 'em', 'strong', 'b', 'i', 'u', 'small', 'a'],
    allowedAttributes: { a: ['href', 'target', 'rel'] },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href ?? '';
        const isExt = /^https?:/i.test(href);
        return {
          tagName,
          attribs: isExt
            ? { href, target: '_blank', rel: 'noreferrer' }
            : { href },
        };
      },
    },
  });
}

/** Teks kaya multi-paragraf: baris kosong memisahkan <p>. */
export function paragraphs(text: string | null | undefined): string {
  if (!text) return '';
  return text
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b) => `<p>${rich(b).replace(/\r?\n/g, '<br>')}</p>`)
    .join('');
}

export function num2(n: number): string {
  return String(n).padStart(2, '0');
}

export function safeUrl(url: string | null | undefined): string {
  const u = (url ?? '').trim();
  if (!u) return '';
  if (/^(https?:|mailto:|tel:|#|\/)/i.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u)) {
    return u;
  }
  return '#';
}

export function youtubeId(input: string | null | undefined): string {
  const s = (input ?? '').trim();
  const m = s.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  return /^[A-Za-z0-9_-]{11}$/.test(s) ? s : '';
}

export function mapsUrl(query: string): string {
  return `https://maps.google.com/?q=${encodeURIComponent(query)}`;
}

export function mapsEmbedUrl(query: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function whatsappUrl(number: string | null | undefined): string {
  const digits = (number ?? '').replace(/\D+/g, '');
  if (!digits) return '';
  if (digits.startsWith('08')) return `https://wa.me/62${digits.slice(1)}`;
  if (digits.startsWith('628')) return `https://wa.me/${digits}`;
  return `tel:${digits}`;
}

export function assetUrl(path: string | null | undefined): string {
  const p = (path ?? '').trim();
  if (!p) return '';
  if (/^(https?:|\/)/i.test(p)) return p;
  return '/' + p.replace(/^\/+/, '');
}
