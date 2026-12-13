import { IntroPostcardData } from '../types/postcard';

export function encodeIntroCardToUrl(data: IntroPostcardData): string {
  try {
    const payload: IntroPostcardData = {
      ...data,
      customPhotoUrl: undefined,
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
    return JSON.parse(json) as IntroPostcardData;
  } catch {
    return null;
  }
}
