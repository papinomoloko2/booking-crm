// Glamping & Boutique Cabins Dataset (with local editorial photography)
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
      siteTitle: 'Загородные дома в лесу — прямое бронирование',
      unitWord: 'ночь',
      unitWordPlural: 'ночей',
      checkinRules: 'Заезд с 15:00, выезд до 12:00. Код от умного замка придёт за 2 часа до заезда.',
      categories: [
        { id: 'all', label: 'Все дома' },
        { id: 'aframe', label: 'A-Frame' },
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
          capacity: 4,
          pricePerUnit: 11500,
          metaLine: '48 м² · до 4 гостей · камин, терраса и мангал',
          image: 'aframe1.jpg',
          active: true
        },
        {
          id: 'u_barn_1',
          name: 'Барнхаус «Панорама» с сауной',
          category: 'barn',
          capacity: 6,
          pricePerUnit: 16500,
          metaLine: '72 м² · до 6 гостей · 2 спальни и финская сауна',
          image: 'barn1.jpg',
          active: true
        },
        {
          id: 'u_dome_1',
          name: 'Геокупол «Звёздное небо»',
          category: 'dome',
          capacity: 2,
          pricePerUnit: 9500,
          metaLine: '34 м² · для двоих · панорама 360° и завтрак',
          image: 'dome1.jpg',
          active: true
        },
        {
          id: 'u_aframe_2',
          name: 'A-Frame «У реки» #2',
          category: 'aframe',
          capacity: 4,
          pricePerUnit: 12500,
          metaLine: '52 м² · до 4 гостей · свой пирс и выход к воде',
          image: 'aframe2.jpg',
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
          clientComment: 'Приедем около 16:00, затопите чан к 19:00',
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
          clientComment: 'Семейный отдых',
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
          clientComment: 'Тихий отдых на 3 ночи',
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
          clientComment: 'Будем с собакой',
          managerNote: 'Отправлена ссылка на предоплату',
          createdAt: new Date(Date.now() - 3600000 * 8).toISOString()
        }
      ]
    }
  };
})();
