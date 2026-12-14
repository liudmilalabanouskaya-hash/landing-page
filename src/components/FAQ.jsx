import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import Reveal from './Reveal'

function FAQ() {
  const { t } = useLanguage()
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section section-gray" id="faq">
      <div className="container narrow">
        <Reveal as="h2">{t.faq.title}</Reveal>
        {t.faq.items.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <Reveal className={`faq-item ${isOpen ? 'open' : ''}`} delay={index * 0.08} key={index}>
              <button
                className="faq-question"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
              >
                <span>{item.q}</span>
                <span className="faq-icon">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && <p className="faq-answer">{item.a}</p>}
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

export default FAQ
