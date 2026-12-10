import AceIQJuniorPage from '../../components/AceIQJuniorPage'

export const metadata = {
  title: 'AceIQ Junior: spelling, maths and flashcards for Grade R to 3',
  description: 'Colour coded spelling words, printable practice sheets, maths sheets with answer pages and flashcards for Grade R to 3. English and Afrikaans. No AI. Runs in your own Google Sheet. Pay once.',
  alternates: { canonical: '/aceiq-junior' },
  openGraph: {
    title: 'AceIQ Junior: spelling, maths and flashcards for Grade R to 3',
    description: 'Colour coded spelling, practice sheets, maths and flashcards. English and Afrikaans. Pay once.',
    type: 'website',
    url: 'https://dandelioncreations.co.za/aceiq-junior',
    images: ['/images/aceiq-junior/spelling-colours.webp'],
  },
}

export default function AceIQJunior() {
  return <AceIQJuniorPage />
}
