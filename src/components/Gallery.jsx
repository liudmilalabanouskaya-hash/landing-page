import djSet from '../assets/gallery/dj-set.jpg'
import couple from '../assets/gallery/couple-paintings.jpg'
import paintingWoman from '../assets/gallery/painting-woman.jpg'
import paintingHands from '../assets/gallery/painting-hands.jpg'
import delayAbamaArt from '../assets/gallery/delay-abama-art.jpg'
import studioDog from '../assets/gallery/studio-dog.jpg'
import studioWide from '../assets/gallery/studio-wide.jpg'
import giraffePainting from '../assets/gallery/giraffe-painting.jpg'
import instructor from '../assets/gallery/instructor.jpg'
import { useLanguage } from '../i18n/LanguageContext'
import Reveal from './Reveal'

// Photo files in display order. "key" points to the caption in the translations.
const photos = [
  { src: paintingWoman, key: 'paintingWoman' },
  { src: djSet, key: 'djSet' },
  { src: couple, key: 'couple' },
  { src: paintingHands, key: 'paintingHands' },
  { src: delayAbamaArt, key: 'delayAbamaArt' },
  { src: studioWide, key: 'studioWide' },
  { src: giraffePainting, key: 'giraffePainting' },
  { src: instructor, key: 'instructor' },
  { src: studioDog, key: 'studioDog' },
]

function Gallery() {
  const { t } = useLanguage()

  return (
    <section className="section section-gray" id="gallery">
      <div className="container">
        <Reveal as="h2">{t.gallery.title}</Reveal>
        <div className="gallery-grid">
          {photos.map((photo, index) => (
            // The grid has 3 columns, so photos in the same row appear one after another
            <Reveal as="figure" className="gallery-item" delay={(index % 3) * 0.1} key={photo.key}>
              <img src={photo.src} alt={t.gallery.alts[photo.key]} loading="lazy" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
