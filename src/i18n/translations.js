// All text of the page, in three languages.
// To change a sentence, edit it here - the whole page updates.

export const LANGUAGES = ['pl', 'en', 'ru']

const pl = {
  pageTitle: 'Warsztat malowania + DJ set | 19.12, Warszawa',

  hero: {
    logoLabel: 'Delay Abama na Instagramie',
    tag: 'Noworoczne warsztaty',
    title: 'Warsztat malowania',
    titlePlus: '+ DJ set',
    subtitle: 'Przytulna i luźna atmosfera.',
    dateLabel: 'Data',
    date: '19.12, sobota, start o 14:00',
    placeLabel: 'Miejsce',
    place: 'Brzeska 18, Warszawa',
    instagramLabel: 'Instagram',
    button: 'Zapisz się',
  },

  countdown: {
    ariaLabel: 'Czas do rozpoczęcia wydarzenia',
    soon: 'WKRÓTCE!',
    left: 'do startu',
    started: 'Wydarzenie się rozpoczęło!',
    days: { one: 'dzień', few: 'dni', many: 'dni', other: 'dni' },
    hours: { one: 'godzina', few: 'godziny', many: 'godzin', other: 'godzin' },
  },

  about: {
    title: 'O wydarzeniu',
    p1: 'Noworoczne warsztaty malowania. Przytulna i luźna atmosfera.',
    p2: 'Warsztat trwa 2,5–3 godziny, a w tle gra DJ set. Wszystkie materiały, napoje, przekąski i prosecco są wliczone w cenę: 120 zł.',
  },

  program: {
    title: 'Program',
    items: [
      {
        time: '14:00',
        title: 'Start warsztatu malowania',
        text: 'Zaczynamy w sobotę 19.12 przy Brzeskiej 18.',
      },
      {
        time: 'W trakcie',
        title: 'DJ set',
        text: 'Muzyka od dj.delay_abama podczas warsztatu.',
      },
      {
        time: '16:30–17:00',
        title: 'Zakończenie',
        text: 'Całość trwa 2,5–3 godziny.',
      },
    ],
  },

  speakers: {
    title: 'Prowadzący',
    logoAlt: 'Logo',
    instagram: 'Instagram',
    paintingRole: 'Warsztat malowania',
    djRole: 'DJ set',
  },

  gallery: {
    title: 'Galeria',
    alts: {
      paintingWoman: 'Uczestniczka maluje obraz na sztalugach',
      djSet: 'DJ przy konsolecie podczas seta',
      couple: 'Para z namalowanymi obrazami czarnych kotów',
      paintingHands: 'Malowanie pędzlem na ciemnym płótnie',
      delayAbamaArt: 'Grafika Delay Abama',
      studioWide: 'Uczestnicy malują przy wspólnym stole w pracowni',
      giraffePainting: 'Obraz żyrafy z liśćmi monstery na sztalugach',
      instructor: 'Instruktorka pomaga uczestniczce podczas warsztatów',
      studioDog: 'Uczestniczka z pieskiem w pracowni malarskiej',
    },
  },

  faq: {
    title: 'Najczęstsze pytania',
    items: [
      { q: 'Gdzie odbywa się wydarzenie?', a: 'Brzeska 18, Warszawa.' },
      { q: 'Kiedy i o której godzinie?', a: 'W sobotę 19.12, start o 14:00.' },
      { q: 'Ile trwa warsztat?', a: 'Około 2,5–3 godzin.' },
      {
        q: 'Ile kosztuje udział i co jest wliczone w cenę?',
        a: 'Udział kosztuje 120 zł. Wszystkie materiały, napoje, przekąski i prosecco są wliczone w cenę.',
      },
      {
        q: 'Gdzie znajdę więcej informacji?',
        a: 'Na Instagramie: @flexi_pl oraz @dj.delay_abama.',
      },
    ],
  },

  registration: {
    title: 'Zapisz się',
    name: 'Imię i nazwisko',
    email: 'E-mail (opcjonalnie)',
    phone: 'Numer telefonu',
    submit: 'Zapisz się',
    sending: 'Wysyłanie...',
    consent:
      'Zgadzam się na przetwarzanie moich danych (imię, telefon, e-mail) przez organizatorów wyłącznie w celu organizacji tego wydarzenia.',
    errors: {
      nameRequired: 'Podaj imię i nazwisko.',
      emailInvalid: 'Podaj poprawny adres e-mail.',
      phoneRequired: 'Podaj numer telefonu.',
      phoneInvalid: 'Podaj poprawny numer telefonu.',
      consentRequired: 'Zaznacz zgodę, aby się zapisać.',
      duplicate: 'Ten numer telefonu jest już zapisany.',
      sendFailed: 'Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub napisz do nas na Instagramie.',
    },
    successTitle: 'Jesteś zapisany/a!',
    success: (name) =>
      `Dziękujemy, ${name}. Do zobaczenia 19.12 o 14:00 przy Brzeskiej 18 w Warszawie.`,
    fullTitle: 'Brak wolnych miejsc',
    fullText: 'Wszystkie miejsca na warsztat są już zajęte. Napisz do nas na Instagramie, aby dowiedzieć się o kolejnych terminach.',
  },
}

const en = {
  pageTitle: 'Painting workshop + DJ set | 19.12, Warsaw',

  hero: {
    logoLabel: 'Delay Abama on Instagram',
    tag: 'New Year workshops',
    title: 'Painting workshop',
    titlePlus: '+ DJ set',
    subtitle: 'A cozy and relaxed atmosphere.',
    dateLabel: 'Date',
    date: '19.12, Saturday, starts at 14:00',
    placeLabel: 'Place',
    place: 'Brzeska 18, Warsaw',
    instagramLabel: 'Instagram',
    button: 'Register',
  },

  countdown: {
    ariaLabel: 'Time until the event starts',
    soon: 'SOON!',
    left: 'left',
    started: 'Event Started!',
    days: { one: 'day', other: 'days' },
    hours: { one: 'hour', other: 'hours' },
  },

  about: {
    title: 'About the event',
    p1: 'New Year painting workshops. A cozy and relaxed atmosphere.',
    p2: 'The workshop lasts 2.5–3 hours, with a DJ set playing in the background. All materials, drinks, snacks and prosecco are included in the price: 120 zł.',
  },

  program: {
    title: 'Program',
    items: [
      {
        time: '14:00',
        title: 'Painting workshop starts',
        text: 'We start on Saturday 19.12 at Brzeska 18.',
      },
      {
        time: 'During',
        title: 'DJ set',
        text: 'Music by dj.delay_abama during the workshop.',
      },
      {
        time: '16:30–17:00',
        title: 'Wrap-up',
        text: 'The whole event lasts 2.5–3 hours.',
      },
    ],
  },

  speakers: {
    title: 'Hosts',
    logoAlt: 'Logo',
    instagram: 'Instagram',
    paintingRole: 'Painting workshop',
    djRole: 'DJ set',
  },

  gallery: {
    title: 'Gallery',
    alts: {
      paintingWoman: 'A participant painting on an easel',
      djSet: 'A DJ at the console during the set',
      couple: 'A couple with their paintings of black cats',
      paintingHands: 'Painting with a brush on a dark canvas',
      delayAbamaArt: 'Delay Abama artwork',
      studioWide: 'Participants painting at a shared table in the studio',
      giraffePainting: 'A painting of a giraffe with monstera leaves on an easel',
      instructor: 'The instructor helping a participant during the workshop',
      studioDog: 'A participant with a little dog in the painting studio',
    },
  },

  faq: {
    title: 'Frequently asked questions',
    items: [
      { q: 'Where does the event take place?', a: 'Brzeska 18, Warsaw.' },
      { q: 'When and at what time?', a: 'On Saturday 19.12, starting at 14:00.' },
      { q: 'How long is the workshop?', a: 'About 2.5–3 hours.' },
      {
        q: 'How much does it cost and what is included in the price?',
        a: 'Participation costs 120 zł. All materials, drinks, snacks and prosecco are included in the price.',
      },
      {
        q: 'Where can I find more information?',
        a: 'On Instagram: @flexi_pl and @dj.delay_abama.',
      },
    ],
  },

  registration: {
    title: 'Register',
    name: 'Full name',
    email: 'E-mail (optional)',
    phone: 'Phone number',
    submit: 'Register',
    sending: 'Sending...',
    consent:
      'I agree that the organizers may use my details (name, phone, e-mail) only to organize this event.',
    errors: {
      nameRequired: 'Please enter your full name.',
      emailInvalid: 'Please enter a valid e-mail address.',
      phoneRequired: 'Please enter your phone number.',
      phoneInvalid: 'Please enter a valid phone number.',
      consentRequired: 'Please tick the box to register.',
      duplicate: 'This phone number is already registered.',
      sendFailed: 'Your registration could not be sent. Please try again or message us on Instagram.',
    },
    successTitle: "You're registered!",
    success: (name) =>
      `Thank you, ${name}. See you on 19.12 at 14:00 at Brzeska 18 in Warsaw.`,
    fullTitle: 'Sold out',
    fullText: 'All seats for the workshop are taken. Message us on Instagram to hear about the next dates.',
  },
}

const ru = {
  pageTitle: 'Мастер-класс по рисованию + DJ-сет | 19.12, Варшава',

  hero: {
    logoLabel: 'Delay Abama в Instagram',
    tag: 'Новогодние мастер-классы',
    title: 'Мастер-класс по рисованию',
    titlePlus: '+ DJ-сет',
    subtitle: 'Уютная и непринуждённая атмосфера.',
    dateLabel: 'Дата',
    date: '19.12, суббота, начало в 14:00',
    placeLabel: 'Место',
    place: 'Brzeska 18, Варшава',
    instagramLabel: 'Instagram',
    button: 'Записаться',
  },

  countdown: {
    ariaLabel: 'Время до начала мероприятия',
    soon: 'СКОРО!',
    left: 'до начала',
    started: 'Мероприятие началось!',
    days: { one: 'день', few: 'дня', many: 'дней', other: 'дня' },
    hours: { one: 'час', few: 'часа', many: 'часов', other: 'часа' },
  },

  about: {
    title: 'О мероприятии',
    p1: 'Новогодний мастер-класс по рисованию. Уютная и непринуждённая атмосфера.',
    p2: 'Мастер-класс длится 2,5–3 часа, а на фоне играет DJ-сет. Все материалы, напитки, закуски и просекко включены в стоимость: 120 zł.',
  },

  program: {
    title: 'Программа',
    items: [
      {
        time: '14:00',
        title: 'Начало мастер-класса',
        text: 'Начинаем в субботу, 19.12, по адресу Brzeska 18.',
      },
      {
        time: 'Во время',
        title: 'DJ-сет',
        text: 'Музыка от dj.delay_abama во время мастер-класса.',
      },
      {
        time: '16:30–17:00',
        title: 'Завершение',
        text: 'Всё мероприятие длится 2,5–3 часа.',
      },
    ],
  },

  speakers: {
    title: 'Ведущие',
    logoAlt: 'Логотип',
    instagram: 'Instagram',
    paintingRole: 'Мастер-класс по рисованию',
    djRole: 'DJ-сет',
  },

  gallery: {
    title: 'Галерея',
    alts: {
      paintingWoman: 'Участница рисует картину на мольберте',
      djSet: 'Диджей за пультом во время сета',
      couple: 'Пара с нарисованными картинами чёрных котов',
      paintingHands: 'Рисование кистью на тёмном холсте',
      delayAbamaArt: 'Графика Delay Abama',
      studioWide: 'Участники рисуют за общим столом в студии',
      giraffePainting: 'Картина с жирафом и листьями монстеры на мольберте',
      instructor: 'Инструктор помогает участнице во время мастер-класса',
      studioDog: 'Участница с собачкой в художественной студии',
    },
  },

  faq: {
    title: 'Частые вопросы',
    items: [
      { q: 'Где проходит мероприятие?', a: 'Brzeska 18, Варшава.' },
      { q: 'Когда и во сколько?', a: 'В субботу, 19.12, начало в 14:00.' },
      { q: 'Сколько длится мастер-класс?', a: 'Около 2,5–3 часов.' },
      {
        q: 'Сколько стоит участие и что входит в цену?',
        a: 'Участие стоит 120 zł. Все материалы, напитки, закуски и просекко включены в стоимость.',
      },
      {
        q: 'Где найти больше информации?',
        a: 'В Instagram: @flexi_pl и @dj.delay_abama.',
      },
    ],
  },

  registration: {
    title: 'Записаться',
    name: 'Имя и фамилия',
    email: 'E-mail (необязательно)',
    phone: 'Номер телефона',
    submit: 'Записаться',
    sending: 'Отправка...',
    consent:
      'Я согласен/на, чтобы организаторы использовали мои данные (имя, телефон, e-mail) только для организации этого мероприятия.',
    errors: {
      nameRequired: 'Укажите имя и фамилию.',
      emailInvalid: 'Укажите корректный адрес e-mail.',
      phoneRequired: 'Укажите номер телефона.',
      phoneInvalid: 'Укажите корректный номер телефона.',
      consentRequired: 'Поставьте галочку, чтобы записаться.',
      duplicate: 'Этот номер телефона уже записан.',
      sendFailed: 'Не удалось отправить заявку. Попробуйте ещё раз или напишите нам в Instagram.',
    },
    successTitle: 'Вы записаны!',
    success: (name) =>
      `Спасибо, ${name}. До встречи 19.12 в 14:00 по адресу Brzeska 18 в Варшаве.`,
    fullTitle: 'Мест нет',
    fullText: 'Все места на мастер-класс заняты. Напишите нам в Instagram, чтобы узнать о следующих датах.',
  },
}

export const translations = { pl, en, ru }
