import djSet from '../assets/gallery/dj-set.jpg'
import couple from '../assets/gallery/couple-paintings.jpg'
import paintingWoman from '../assets/gallery/painting-woman.jpg'
import paintingHands from '../assets/gallery/painting-hands.jpg'
import delayAbamaArt from '../assets/gallery/delay-abama-art.jpg'
import studioDog from '../assets/gallery/studio-dog.jpg'
import studioWide from '../assets/gallery/studio-wide.jpg'
import giraffePainting from '../assets/gallery/giraffe-painting.jpg'
import instructor from '../assets/gallery/instructor.jpg'

const photos = [
  { src: paintingWoman, alt: 'Uczestniczka maluje obraz na sztalugach' },
  { src: djSet, alt: 'DJ przy konsolecie podczas seta' },
  { src: couple, alt: 'Para z namalowanymi obrazami czarnych kotów' },
  { src: paintingHands, alt: 'Malowanie pędzlem na ciemnym płótnie' },
  { src: delayAbamaArt, alt: 'Grafika Delay Abama' },
  { src: studioWide, alt: 'Uczestnicy malują przy wspólnym stole w pracowni' },
  { src: giraffePainting, alt: 'Obraz żyrafy z liśćmi monstery na sztalugach' },
  { src: instructor, alt: 'Instruktorka pomaga uczestniczce podczas warsztatów' },
  { src: studioDog, alt: 'Uczestniczka z pieskiem w pracowni malarskiej' },
]

function Gallery() {
  return (
    <section className="section section-gray" id="gallery">
      <div className="container">
        <h2>Galeria</h2>
        <div className="gallery-grid">
          {photos.map((photo) => (
            <figure className="gallery-item" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
