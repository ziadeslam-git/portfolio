export interface EventEntry { slug: string; name: string; date?: string; description?: string; kind?: string; location?: string; externalUrl?: string; images: { src: string; alt: string; caption?: string }[] }
export const events: EventEntry[] = [];
