import { IntroPostcardData, DEFAULT_INTRO_CARD } from '../types/postcard';

export function encodeIntroCardToUrl(data: IntroPostcardData): string {
  try {
    const payload: IntroPostcardData = {
      ...data,
      customPhotoUrl: undefined, // keep URL length safe
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    const binString = Array.from(bytes, (b) => String.fromCodePoint(b)).join('');
    const base64 = btoa(binString)
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
    const url = new URL(window.location.href);
    url.searchParams.set('intro', base64);
    return url.toString();
  } catch {
    return window.location.href;
  }
}

export function decodeIntroCardFromUrl(): IntroPostcardData | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('intro');
    if (!encoded) return null;

    const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const binString = atob(base64);
    const bytes = Uint8Array.from(binString, (m) => m.codePointAt(0)!);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<IntroPostcardData>;
    return {
      ...DEFAULT_INTRO_CARD,
      ...parsed,
    };
  } catch {
    return null;
  }
}

export function exportProfileAsJson(data: IntroPostcardData) {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const slug = (data.displayName || 'profile')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-');
  a.href = url;
  a.download = `${slug}-intro-postcard.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseImportedProfileJson(rawText: string): IntroPostcardData {
  const parsed = JSON.parse(rawText) as Partial<IntroPostcardData>;
  if (!parsed || typeof parsed !== 'object' || !parsed.displayName) {
    throw new Error('Invalid Intro Postcard JSON format');
  }
  return {
    ...DEFAULT_INTRO_CARD,
    ...parsed,
    stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
    skills: Array.isArray(parsed.skills) ? parsed.skills : [],
    favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
  };
}