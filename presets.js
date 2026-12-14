// Multi-niche realistic datasets for the Flagship Booking + Client Cabinet + CRM Platform
// Supports instant switching between Glamping, Car Rental, and Yacht/ATV Rental (?preset=glamping|auto|yacht)

(function () {
  function addDays(offset) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d.toISOString().slice(0, 10);
  }

  window.FLAGSHIP_PRESETS = {
    glamping: {
      id: 'glamping',
      label: 'Глэмпинг и дома',
      siteTitle: 'Бронирование домиков и отдыха',
      siteSubtitle: 'Выберите даты заезда — система покажет свободные дома, итоговую стоимость и мгновенно оформит бронь',
      unitWord: 'ночь',
      unitWordPlural: 'ночей',
      guestLabel: 'Гостей',
      checkinLabel: 'Заезд',
      checkoutLabel: 'Выезд',
      checkinRules: 'Заезд с 15:00, выезд до 12:00. Код от умного замка придёт за 2 часа до заезда.',
      categories: [
        { id: 'all', label: 'Все объекты' },
        { id: 'aframe', label: 'A-Frame дома' },
        { id: 'barn', label: 'Барнхаусы' },
        { id: 'dome', label: 'Геокупола' }
      ],
      addons: [
        { id: 'chan', name: 'Сибирский банный чан на дровах', desc: 'Топка с пихтой и цитрусами к вашему заезду', price: 5000 },
        { id: 'banya', name: 'Русская баня на дровах (3 часа)', desc: 'Веники, травяной чай, полотенца включены', price: 4500 },
        { id: 'late', name: 'Поздний выезд до 16:00', desc: 'Спокойное утро без спешки', price: 2500 },
        { id: 'bbq', name: 'Набор для гриля и угли', desc: 'Уголь, розжиг, решётка, шампуры', price: 1200 }
      ],
      units: [
        {
          id: 'u_aframe_1',
          name: 'A-Frame «Сосновый бор» #1',
          category: 'aframe',
          categoryLabel: 'A-Frame дом',
          capacity: 4,
          pricePerUnit: 11500,
          areaInfo: '48 м² • терраса + мангал',
          accent: '#1e3a5f',
          features: ['Панорамные окна', 'Камин на дровах', 'Тёплый пол', 'Wi-Fi', 'Кухня'],
          description: 'Уединённый треугольный дом в сосновом лесу с собственной террасой, костровой зоной и видом на озеро.',
          active: true
        },
        {
          id: 'u_barn_1',
          name: 'Барнхаус «Панорама» с сауной',
          category: 'barn',
          categoryLabel: 'Барнхаус',
          capacity: 6,
          pricePerUnit: 16500,
          areaInfo: '72 м² • 2 спальни + сауна',
          accent: '#2563eb',
          features: ['Личная сауна', '2 спальни', 'Посудомойка', 'Проектор', 'Чан на террасе'],
          description: 'Просторный современный дом для семьи или компании до 6 человек со встроенной финской сауной.',
          active: true
        },
        {
          id: 'u_dome_1',
          name: 'Геокупол «Звёздное небо»',
          category: 'dome',
          categoryLabel: 'Геокупол',
          capacity: 2,
          pricePerUnit: 9500,
          areaInfo: '34 м² • для двоих',
          accent: '#0f766e',
          features: ['Купол 360°', 'Кондиционер', 'Ванна у окна', 'Завтрак включён'],
          description: 'Романтический купольный номер на первой линии с панорамным видом на лес и звёздное небо.',
          active: true
        },
        {
          id: 'u_aframe_2',
          name: 'A-Frame «У реки» #2',
          category: 'aframe',
          categoryLabel: 'A-Frame дом',
          capacity: 4,
          pricePerUnit: 12500,
          areaInfo: '52 м² • выход к воде',
          accent: '#334155',
          features: ['Свой пирс', 'Камин', 'Можно с питомцем', 'Парковка у дома'],
          description: 'Дом прямо у берега с личной зоной барбекю, гамаком и собственным выходом к реке.',
          active: true
        }
      ],
      initialBookings: [
        {
          id: 'b_101',
          code: 'BK-4821',
          unitId: 'u_aframe_1',
          unitName: 'A-Frame «Сосновый бор» #1',
          startDate: addDays(1),
          endDate: addDays(3),
          guests: 2,
          addons: [{ id: 'chan', name: 'Сибирский банный чан на дровах', price: 5000 }],
          baseTotal: 23000,
          addonsTotal: 5000,
          discountAmount: 0,
          totalPrice: 28000,
          prepaymentPaid: true,
          status: 'confirmed',
          clientName: 'Алексей Морозов',
          clientPhone: '+7 (912) 450-11-22',
          clientComment: 'Приедем около 16:00, затопите чан к 19:00 пожалуйста',
          managerNote: 'Предоплата 10 000 ₽ на СБП получена',
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
          id: 'b_102',
          code: 'BK-5104',
          unitId: 'u_barn_1',
          unitName: 'Барнхаус «Панорама» с сауной',
          startDate: addDays(0),
          endDate: addDays(2),
          guests: 5,
          addons: [{ id: 'banya', name: 'Русская баня на дровах (3 часа)', price: 4500 }],
          baseTotal: 33000,
          addonsTotal: 4500,
          discountAmount: 0,
          totalPrice: 37500,
          prepaymentPaid: true,
          status: 'active',
          clientName: 'Марина Соколова',
          clientPhone: '+7 (905) 882-34-10',
          clientComment: 'Отмечаем день рождения',
          managerNote: 'Заехали вовремя, остаток оплачен',
          createdAt: new Date(Date.now() - 86400000 * 4).toISOString()
        },
        {
          id: 'b_103',
          code: 'BK-6290',
          unitId: 'u_dome_1',
          unitName: 'Геокупол «Звёздное небо»',
          startDate: addDays(3),
          endDate: addDays(6),
          guests: 2,
          addons: [],
          baseTotal: 28500,
          addonsTotal: 0,
          discountAmount: 2850,
          totalPrice: 25650,
          prepaymentPaid: false,
          status: 'new',
          clientName: 'Дмитрий Волков',
          clientPhone: '+7 (982) 114-90-05',
          clientComment: 'Хотим тихий отдых на 3 ночи',
          managerNote: '',
          createdAt: new Date(Date.now() - 3600000 * 3).toISOString()
        },
        {
          id: 'b_104',
          code: 'BK-7115',
          unitId: 'u_aframe_2',
          unitName: 'A-Frame «У реки» #2',
          startDate: addDays(5),
          endDate: addDays(7),
          guests: 3,
          addons: [{ id: 'bbq', name: 'Набор для гриля и угли', price: 1200 }],
          baseTotal: 25000,
          addonsTotal: 1200,
          discountAmount: 0,
          totalPrice: 26200,
          prepaymentPaid: false,
          status: 'pending',
          clientName: 'Екатерина Белова',
          clientPhone: '+7 (916) 773-21-98',
          clientComment: 'Будем с корги',
          managerNote: 'Отправлена ссылка на предоплату',
          createdAt: new Date(Date.now() - 3600000 * 8).toISOString()
        }
      ]
    },

    auto: {
      id: 'auto',
      label: 'Прокат авто',
      siteTitle: 'Онлайн-прокат автомобилей',
      siteSubtitle: 'Выберите даты аренды — система покажет свободные автомобили, точную стоимость и оформит бронь без звонков',
      unitWord: 'сутки',
      unitWordPlural: 'суток',
      guestLabel: 'Водителей',
      checkinLabel: 'Получение',
      checkoutLabel: 'Возврат',
      checkinRules: 'Понадобятся паспорт и права (стаж от 2 лет). Подача автомобиля чистым и с полным баком.',
      categories: [
        { id: 'all', label: 'Весь автопарк' },
        { id: 'comfort', label: 'Комфорт' },
        { id: 'suv', label: 'Кроссоверы' },
        { id: 'premium', label: 'Премиум / Кабрио' }
      ],
      addons: [
        { id: 'airport', name: 'Подача в аэропорт / к терминалу', desc: 'Встреча с табличкой точно к рейсу', price: 1500 },
        { id: 'kasko', name: 'Полная страховка без франшизы', desc: 'Спокойная поездка без риска залога', price: 2400 },
        { id: 'child', name: 'Детское кресло / бустер', desc: 'Подберём по возрасту ребёнка', price: 600 },
        { id: 'unlim', name: 'Безлимитный пробег', desc: 'Снятие ограничения 300 км/сутки', price: 1800 }
      ],
      units: [
        {
          id: 'c_camry',
          name: 'Toyota Camry 2.5 AT (2023)',
          category: 'comfort',
          categoryLabel: 'Бизнес-седан',
          capacity: 5,
          pricePerUnit: 5800,
          areaInfo: 'АКПП • 2.5 л • климат • камера 360°',
          accent: '#1e293b',
          features: ['Без залога с КАСКО', 'CarPlay', 'Кожаный салон', 'Подогрев всех сидений'],
          description: 'Идеальный комфортный седан для города и трассы. Минимальный пробег, идеальное состояние.',
          active: true
        },
        {
          id: 'c_monjaro',
          name: 'Geely Monjaro Flagship 4WD (2024)',
          category: 'suv',
          categoryLabel: 'Кроссовер 4WD',
          capacity: 5,
          pricePerUnit: 7900,
          areaInfo: 'Полный привод • 238 л.с. • панорама',
          accent: '#2563eb',
          features: ['Полный привод', 'Панорамная крыша', 'Адаптивный круиз', 'Вентиляция'],
          description: 'Флагманский кроссовер для поездок в горы и дальних маршрутов. Просторный багажник.',
          active: true
        },
        {
          id: 'c_bmw',
          name: 'BMW 420i Cabrio M-Sport',
          category: 'premium',
          categoryLabel: 'Кабриолет',
          capacity: 4,
          pricePerUnit: 14500,
          areaInfo: 'АКПП • откидная крыша • M-пакет',
          accent: '#0f172a',
          features: ['Складная крыша', 'Harman Kardon', 'Спорт-сиденья', 'Идеально для побережья'],
          description: 'Яркий кабриолет для отдыха у моря и фотосессий. Быстрая подача в любую точку города.',
          active: true
        },
        {
          id: 'c_polo',
          name: 'Volkswagen Polo AT (2023)',
          category: 'comfort',
          categoryLabel: 'Комфорт',
          capacity: 5,
          pricePerUnit: 3400,
          areaInfo: 'АКПП • экономичный • 6.5л/100км',
          accent: '#334155',
          features: ['Автомат', 'Кондиционер', 'Bluetooth', 'Большой багажник'],
          description: 'Надёжный и экономичный автомобиль на каждый день. Отличный вариант для деловой поездки.',
          active: true
        }
      ],
      initialBookings: [
        {
          id: 'a_201',
          code: 'AR-3012',
          unitId: 'c_monjaro',
          unitName: 'Geely Monjaro Flagship 4WD (2024)',
          startDate: addDays(1),
          endDate: addDays(4),
          guests: 1,
          addons: [{ id: 'airport', name: 'Подача в аэропорт / к терминалу', price: 1500 }],
          baseTotal: 23700,
          addonsTotal: 1500,
          discountAmount: 2370,
          totalPrice: 22830,
          prepaymentPaid: true,
          status: 'confirmed',
          clientName: 'Игорь Смирнов',
          clientPhone: '+7 (918) 334-12-88',
          clientComment: 'Рейс SU-1124 прилёт в 14:20',
          managerNote: 'Права проверены, авто на мойке',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: 'a_202',
          code: 'AR-4418',
          unitId: 'c_bmw',
          unitName: 'BMW 420i Cabrio M-Sport',
          startDate: addDays(0),
          endDate: addDays(2),
          guests: 1,
          addons: [{ id: 'kasko', name: 'Полная страховка без франшизы', price: 2400 }],
          baseTotal: 29000,
          addonsTotal: 2400,
          discountAmount: 0,
          totalPrice: 31400,
          prepaymentPaid: true,
          status: 'active',
          clientName: 'Артём Киселёв',
          clientPhone: '+7 (999) 510-77-01',
          clientComment: 'Подача к отелю',
          managerNote: 'Выдан с полным баком',
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
          id: 'a_203',
          code: 'AR-5591',
          unitId: 'c_camry',
          unitName: 'Toyota Camry 2.5 AT (2023)',
          startDate: addDays(2),
          endDate: addDays(5),
          guests: 1,
          addons: [],
          baseTotal: 17400,
          addonsTotal: 0,
          discountAmount: 1740,
          totalPrice: 15660,
          prepaymentPaid: false,
          status: 'new',
          clientName: 'Олег Тарасов',
          clientPhone: '+7 (921) 800-44-19',
          clientComment: 'Нужна машина в центре',
          managerNote: '',
          createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
        }
      ]
    },

    yacht: {
      id: 'yacht',
      label: 'Яхты и техника',
      siteTitle: 'Бронирование яхт, катеров и туров',
      siteSubtitle: 'Выберите даты аренды — посмотрите свободные суда и технику, добавьте опции и закрепите слот онлайн',
      unitWord: 'день',
      unitWordPlural: 'дней',
      guestLabel: 'Участников',
      checkinLabel: 'Дата начала',
      checkoutLabel: 'Дата окончания',
      checkinRules: 'Посадка/старт за 15 минут до времени выхода. Инструктаж и спасательная экипировка включены.',
      categories: [
        { id: 'all', label: 'Вся техника' },
        { id: 'yacht', label: 'Яхты и катера' },
        { id: 'atv', label: 'Квадроциклы / Багги' }
      ],
      addons: [
        { id: 'captain', name: 'Сопровождение гида / капитана', desc: 'Построит лучший маршрут по бухтам или горам', price: 4000 },
        { id: 'photo', name: 'Фото и видеосъёмка с дрона', desc: 'Смонтированный ролик на следующий день', price: 5500 },
        { id: 'catering', name: 'Фуршет / фруктовая корзина на борт', desc: 'Свежие закуски и напитки на компанию', price: 6000 }
      ],
      units: [
        {
          id: 'y_azimut',
          name: 'Моторная яхта Azimut 42',
          category: 'yacht',
          categoryLabel: 'Яхта',
          capacity: 10,
          pricePerUnit: 48000,
          areaInfo: '13 м • 2 каюты • флайбридж',
          accent: '#1d4ed8',
          features: ['До 10 гостей', 'Аудиосистема', 'Камбуз и холодильник', 'Снасти для рыбалки'],
          description: 'Комфортабельная итальянская яхта с просторной верхней палубой для отдыха, праздников и морских прогулок.',
          active: true
        },
        {
          id: 'y_kater',
          name: 'Скоростной катер Sea Ray 270',
          category: 'yacht',
          categoryLabel: 'Катер',
          capacity: 7,
          pricePerUnit: 24000,
          areaInfo: '8.5 м • тентовая крыша • музыка',
          accent: '#0369a1',
          features: ['До 7 гостей', 'Быстрый выход', 'Тент от солнца', 'Столик на палубе'],
          description: 'Манёвренный катер для прогулок по рекам, каналам или выходу в открытое море на закате.',
          active: true
        },
        {
          id: 'y_buggy',
          name: 'Багги BRP Maverick X3 Turbo (2 места)',
          category: 'atv',
          categoryLabel: 'Багги тур',
          capacity: 2,
          pricePerUnit: 18500,
          areaInfo: '195 л.с. • экипировка + шлемы',
          accent: '#0f172a',
          features: ['Полная экипировка', 'Горный маршрут', 'Инструктаж', 'Чай на привале'],
          description: 'Топовый спортивный багги для экстремального маршрута по лесным тропам и горным перевалам.',
          active: true
        }
      ],
      initialBookings: [
        {
          id: 'y_301',
          code: 'YT-9041',
          unitId: 'y_azimut',
          unitName: 'Моторная яхта Azimut 42',
          startDate: addDays(1),
          endDate: addDays(2),
          guests: 8,
          addons: [{ id: 'catering', name: 'Фуршет / фруктовая корзина на борт', price: 6000 }],
          baseTotal: 48000,
          addonsTotal: 6000,
          discountAmount: 0,
          totalPrice: 54000,
          prepaymentPaid: true,
          status: 'confirmed',
          clientName: 'Сергей Павлов',
          clientPhone: '+7 (988) 211-05-40',
          clientComment: 'Выход на закат в 17:00',
          managerNote: 'Капитан назначен, предоплата 15к получена',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: 'y_302',
          code: 'YT-9188',
          unitId: 'y_buggy',
          unitName: 'Багги BRP Maverick X3 Turbo (2 места)',
          startDate: addDays(2),
          endDate: addDays(3),
          guests: 2,
          addons: [{ id: 'photo', name: 'Фото и видеосъёмка с дрона', price: 5500 }],
          baseTotal: 18500,
          addonsTotal: 5500,
          discountAmount: 0,
          totalPrice: 24000,
          prepaymentPaid: false,
          status: 'new',
          clientName: 'Никита Орлов',
          clientPhone: '+7 (928) 774-90-12',
          clientComment: 'Хотим маршрут на смотровую',
          managerNote: '',
          createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
        }
      ]
    }
  };
})();
