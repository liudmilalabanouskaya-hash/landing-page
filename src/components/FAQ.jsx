import { useState } from 'react'

const questions = [
  {
    q: 'Gdzie odbywa się wydarzenie?',
    a: 'Brzeska 18, Warszawa.',
  },
  {
    q: 'Kiedy i o której godzinie?',
    a: 'W sobotę 19.12, start o 14:00.',
  },
  {
    q: 'Ile trwa warsztat?',
    a: 'Około 2,5–3 godzin.',
  },
  {
    q: 'Ile kosztuje udział i co jest wliczone w cenę?',
    a: 'Udział kosztuje 120 zł. Wszystkie materiały, napoje, przekąski i prosecco są wliczone w cenę.',
  },
  {
    q: 'Gdzie znajdę więcej informacji?',
    a: 'Na Instagramie: @flexi_pl oraz @dj.delay_abama.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section section-gray" id="faq">
      <div className="container narrow">
        <h2>Najczęstsze pytania</h2>
        {questions.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <div className={`faq-item ${isOpen ? 'open' : ''}`} key={item.q}>
              <button
                className="faq-question"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
              >
                <span>{item.q}</span>
                <span className="faq-icon">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && <p className="faq-answer">{item.a}</p>}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FAQ
