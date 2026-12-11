import { useState } from 'react'

const questions = [
  {
    q: 'Who can attend the event?',
    a: 'All employees and invited guests. You do not need any musical experience.',
  },
  {
    q: 'Is the event free?',
    a: 'Yes. Registration, lunch and the evening concert are free for registered attendees.',
  },
  {
    q: 'What should I bring?',
    a: 'Just yourself and good mood. All instruments for the workshop are provided.',
  },
  {
    q: 'Can I bring a guest?',
    a: 'Each guest needs to register separately, as places are limited.',
  },
  {
    q: 'Will the sessions be recorded?',
    a: 'The keynote will be recorded and shared with all attendees after the event.',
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
        <h2>Frequently Asked Questions</h2>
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
