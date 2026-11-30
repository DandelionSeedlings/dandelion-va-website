// src/app/wishes/memorybloom/layout.jsx
//
// page.jsx here is 'use client' (it holds form/gallery state), and
// Next.js won't let a client component export `metadata` — so this
// small server-component layout carries MemoryBloom's own title,
// description and Open Graph tags instead of inheriting the generic
// ones from src/app/wishes/layout.jsx.

export const metadata = {
  title: 'MemoryBloom | Live Guest Photo Album | Dandelion Wishes',
  description:
    'Guests scan one QR code and add their photos to a live album. At Theoné and Ra\'s wedding that was 458 photos in one place. No app needed. R350 launch special.',
  openGraph: {
    title: 'MemoryBloom: 458 photos from one wedding, in one album',
    description: 'Guests scan one QR code and add their photos to a live album. No app needed.',
    images: [{ url: '/images/wishes/memorybloom/theone-ra/signing.jpg', width: 1600, height: 1067, alt: 'Theoné and Ra signing at the head table' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MemoryBloom: 458 photos from one wedding, in one album',
    description: 'Guests scan one QR code and add their photos to a live album. No app needed.',
    images: ['/images/wishes/memorybloom/theone-ra/signing.jpg'],
  },
}

export default function MemoryBloomLayout({ children }) {
  return children
}