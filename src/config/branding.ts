/**
 * Branding presets. Add a client = add an entry here.
 * Logo can be an image URL; if omitted, the initial letter is shown.
 */
export interface Brand {
  id: string
  name: string
  color: string
  logoUrl?: string
}

export const brands: Brand[] = [
  { id: 'acme', name: 'Acme Health', color: '#4f46e5' },
  { id: 'northwind', name: 'Northwind Clinics', color: '#059669' },
  { id: 'lumen', name: 'Lumen Studio', color: '#e11d48' },
]

export function applyBrand(brand: Brand) {
  document.documentElement.style.setProperty('--brand', brand.color)
  document.title = `${brand.name} · Dashboard`
}
