
/* Image keys: "<key>" -> assets/<key>-m.webp (760 px) and assets/<key>-t.webp (400 px thumbnail). Single-size images have no TH entry. */
const ASSET=(()=>{const keys=['puffer-navy','puffer-black','puffer-d1','puffer-d2','puffer-d3','slip-navy','slip-black','slip-pair','boot-navy','sweater-navy','jeans','zip-grey'],IMG={},TH={};
 keys.forEach(k=>{IMG[k]='assets/'+k+'-m.webp';TH[k]='assets/'+k+'-t.webp'});
 ['hero-puffer','hero-look','store-night','logo-splash'].forEach(k=>{IMG[k]='assets/'+k+'.webp'});
 return {mode:'inline',IMG,TH,HERO:'assets/hero-puffer.webp',FULL:'assets/logo-stack-light.png',WORD:'assets/logo-wide-light.png'}})();
/* ================= CONFIGURATION / BUSINESS INFO (single source of truth) ================= */
const BIZ={
  tg:'bilcee_uzbb',        /* questions and orders: Telegram deep links go here */
  tgCoop:'bilcee_andijan', /* wholesale (optom) */
  tgCh:'bilcee_uzb',       /* Telegram channel */
  ig:'bilcee_uzb',         /* Instagram */
  tel:'+998944357700', telShow:'+998 94 435 77 00',
  tel2:'+998931490004', tel2Show:'+998 93 149 00 04',
  telOpt:'+998934180202', telOptShow:'+998 93 418 02 02',
  open:'09:00', close:'24:00', /* 24:00 = midnight; there is no "open now" logic on the site */
  addr:{ru:'г. Андижан, 1-й микрорайон, ул. Фуркат, 211', uz:"Andijon shahri, 1-kichik daha, Furqat ko'chasi 211-uy"},
  mark:{ru:'рынок Конечка', uz:'Konechka bozorchasi'},
  mapQuery:'Andijon Furqat 211 Bilcee' /* address search only: no verified map pin */
};
const TG_MAX_URL=6000;

/* ================= CATALOGUE ================= */
const CL=['M','L','XL','2XL','3XL'], SH=['39','40','41','42','43','44'], TR=['30','31','32','33','34','36','38'];
const COL={
  navy:{ru:'Тёмно-синий',uz:"To'q ko'k",hex:'#1E2A44'}, black:{ru:'Чёрный',uz:'Qora',hex:'#141414'},
  grey:{ru:'Серый',uz:'Kulrang',hex:'#9A9DA3'}, indigo:{ru:'Тёмный индиго',uz:"To'q indigo",hex:'#1F2A44'}
};
const CATS=['outer','knit','shim','shoes'];
/* ph: colour -> image keys that really show that colour. sz: which saved-size profile applies.
   mat: material, shown in the "Material" section (only where the shop stated it). */
const P=[
 {id:'puxovik',cat:'outer',sz:'outer',ru:'Пуховик',uz:'Puxovik',price:420000,sizes:CL,colors:['navy','black'],
  ph:{navy:['puffer-navy'],black:['puffer-black','puffer-d1','puffer-d2','puffer-d3']},mat:{ru:'Плащёвка',uz:'Plashovka'},
  dr:'Пуховик из плащёвки: с капюшоном, подкладка с узором, металлическая молния. Производство: Китай (Гуанчжоу).',
  du:"Plashovka matosidan puxovik: kapyushonli, ichki qismi naqshli, metall zamok. Ishlab chiqarilgan: Xitoy (Guanchjou).",
  kw:'puxovik puhovik пуховик куртка kurtka qishki зимняя plashovka плащёвка'},
 {id:'loafer',cat:'shoes',sz:'shoes',ru:'Слипоны на меху',uz:"Mo'ynali slip-on",price:355000,sizes:['40','41','42','43','44'],colors:['navy','black'],
  ph:{navy:['slip-navy','slip-pair'],black:['slip-black','slip-pair']},mat:{ru:'Экокожа + мех',uz:"Eko-charm + mo'yna"},
  dr:'Слипоны из экокожи, внутри мех. Производство: Китай (Гуанчжоу).',
  du:"Eko-charmdan slip-on, ichi mo'ynali. Ishlab chiqarilgan: Xitoy (Guanchjou).",
  kw:"slipon slip-on слипоны лоферы lofer tufli туфли обувь poyabzal moyna мех"},
 {id:'chelsi',cat:'shoes',sz:'shoes',ru:'Замшевые челси',uz:'Zamsh chelsi',price:415000,
  sizes:SH, // ASSUMED sizes: confirm with shop
  colors:['navy'],ph:{navy:['boot-navy']},mat:{ru:'Замша',uz:'Zamsh'},
  dr:'Ботинки челси из тёмно-синей замши.',du:"To'q ko'k zamshdan chelsi botinka.",
  kw:'chelsi chelsea челси ботинки botinka etik обувь poyabzal zamsh замша'},
 {id:'sviter',cat:'knit',sz:'knit',ru:'Свитер',uz:'Sviter',price:155000,
  sizes:CL, // ASSUMED sizes: confirm with shop
  colors:['navy'],ph:{navy:['sweater-navy','zip-grey']},lk:{navy:['zip-grey','kuz']},
  dr:'Тёмно-синий свитер: под куртку или сам по себе.',du:"To'q ko'k sviter: kurtka ostidan yoki alohida kiyiladi.",
  kw:'sviter свитер кофта kofta trikotaj трикотаж'},
 {id:'jinsi',cat:'shim',sz:'trousers',ru:'Джинсы selvedge',uz:'Selvedge jinsi',price:300000,
  sizes:TR, // ASSUMED sizes: confirm with shop
  colors:['indigo'],ph:{indigo:['jeans','zip-grey']},lk:{indigo:['zip-grey','kuz']},
  dr:'Тёмные джинсы selvedge.',du:"To'q rangli selvedge jinsi.",
  kw:'jinsi джинсы shim брюки штаны denim деним selvedge'},
 {id:'zip',cat:'outer',sz:'outer',ru:'Трикотажная куртка на молнии',uz:'Zamokli trikotaj kurtka',price:540000,
  sizes:CL, // ASSUMED sizes: confirm with shop
  colors:['grey'],ph:{grey:['zip-grey']},lk:{grey:['zip-grey','kuz']},
  dr:'Серая трикотажная куртка на молнии: высокий воротник, карманы на молнии.',du:"Kulrang trikotaj kurtka: baland yoqa, zamokli cho'ntaklar.",
  kw:'zip kurtka куртка kofta кофта zamok zamokli молния trikotaj трикотаж'}
];
const ORD=['puxovik','zip','loafer','chelsi','sviter','jinsi'];
P.forEach(p=>{p.o=ORD.indexOf(p.id)});

/* ================= LOOKS =================
   slots: the pieces of the outfit. alts: catalogue products that can replace a piece.
   hs: hotspot positions in % of the 3:4 photograph. A piece that is not in the photo has no hotspot. */
const LOOKS=[
 {id:'kuz',ru:'Образ с серым трикотажем',uz:'Kulrang trikotaj obraz',img:'zip-grey',occ:['everyday','uni','work','meeting'],style:['smart','minimal'],tone:['grey','navy'],
  slots:[{k:'outer',pid:'zip',color:'grey',alts:['puxovik']},{k:'knit',pid:'sviter',color:'navy'},{k:'bottom',pid:'jinsi',color:'indigo'},{k:'shoes',pid:'chelsi',color:'navy',alts:['loafer']}],
  hs:{outer:[66,47],knit:[54,27],bottom:[10,55]}}, /* the boots are not in the photo */
 /* combination of catalogue pieces: there is no outfit photograph, so the pieces are shown as separate product photos */
 {id:'qish',ru:'Зимний образ',uz:'Qishki obraz',img:null,combo:1,occ:['everyday','uni'],style:['relaxed','minimal'],tone:['black','navy'],
  slots:[{k:'outer',pid:'puxovik',color:'black',alts:['zip']},{k:'knit',pid:'sviter',color:'navy'},{k:'bottom',pid:'jinsi',color:'indigo'},{k:'shoes',pid:'loafer',color:'black',alts:['chelsi']}]}
];

/* ================= TRANSLATION DICTIONARIES =================
   Uzbek strings are typed with ASCII apostrophes and converted once at start (see uzq). */
const plRu=(n,a,b,c)=>n+' '+(n%10===1&&n%100!==11?a:(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c));
const T={
ru:{cur:'сум',demoTag:'демо',skip:'К содержимому',langA:'Язык',
 catalog:'Каталог',looks:'Образы',store:'Магазин',cart:'Корзина',saved:'Избранное',savedS:'Избранное',
 season:'Мужская одежда из Турции и Китая',heroAlt:'Тёмно-синий пуховик BILCEE с капюшоном и узорной подкладкой',
 heroB1:'Смотреть каталог',heroB2:'Готовые образы',f1:'Доставка по Андижану',f1s:'По Андижану',
 catsH:'Разделы',c_outer:'Верхняя одежда',c_knit:'Трикотаж',c_shim:'Брюки и джинсы',c_shoes:'Обувь',
 items:n=>plRu(n,'вещь','вещи','вещей'),nModels:n=>plRu(n,'модель','модели','моделей'),nColors:n=>plRu(n,'цвет','цвета','цветов'),
 sigH:'Соберите свой образ',sigP:'Нажмите на точку на фото: увидите вещь и цену. В образе можно менять размер и цвет каждой вещи, убирать лишнее и сразу видеть сумму.',
 lookTotal:'Образ целиком',allLooks:'Все образы',lCustom:'Настроить образ',featH:'Из каталога',featAll:n=>'Весь каталог: '+plRu(n,'вещь','вещи','вещей'),
 asSizeH:'Ваши размеры',asSizeP:'Сохраните размеры верхней одежды, трикотажа, джинсов и обуви. Сайт отметит их в каждой вещи и в образах.',asSizeB:'Сохранить размеры',asSizeB2:'Изменить размеры',
 styH:'Подберём образ для вас',asStyP:'Четыре коротких вопроса: куда, в каком стиле, какие цвета и бюджет. В ответ — образы из каталога с ценами.',asStyB:'Подобрать образ',stylist:'Подбор образа',
 storeAlt:'Магазин BILCEE вечером: светящаяся вывеска и витрины',stT:'Магазин BILCEE в Андижане',stL:'Приходите примерить: размер подскажут на месте.',
 st1:'Адрес',st1b:'Ориентир',st2:'Часы работы',st6:'Доставка',st5:'Оплата',st5v:'Наличные, карта, Click, перевод',daily:'Ежедневно',
 stTel2:'Ещё телефон',stCh:'Telegram-канал',coopTel:'Оптом: телефон',
 callB:'Позвонить',stB:'Написать в Telegram',mapB:'Найти на карте',copyAddr:'Скопировать адрес',copiedAddr:'Адрес скопирован',qHello:'Здравствуйте, BILCEE! Пишу с сайта.',
 ftOrder:'Заказ',ftMore:'Сервис',coop:'Оптом',mySizes:'Мои размеры',mgrLink:'Демо для владельца',
 fine:'Демонстрационный сайт для BILCEE, не официальный сайт магазина. Цены и наличие подтверждает продавец. Заказ уходит в магазин, только когда вы сами его отправляете.',
 allCats:'Всё',cats:'Разделы',search:'Поиск',searchPh:'Пуховик, свитер, джинсы…',filters:'Размер и цвет',sortL:'Сортировка',
 s_new:'Рекомендуем',s_up:'Сначала дешевле',s_down:'Сначала дороже',fClothes:'Размер одежды',fTrousers:'Размер джинсов',fShoes:'Размер обуви',
 color:'Цвет',colors:'Цвета',size:'Размер',rmFilter:'Убрать фильтр',resetAll:'Сбросить всё',noRes:'Ничего не нашлось',noResP:'Попробуйте другой запрос или откройте раздел целиком.',
 zoomA:'Увеличить фото {k} из {n}',repNote:'Фото этого цвета ({c}) пока нет: показаны другие цвета модели. Точный цвет уточните у продавца.',
 mModel:'Модель',pickModel:'выберите по фото',yours:'ваш',mineNA:'Вашего размера {s} в этой вещи нет.',stockNote:'Наличие размера подтвердит продавец.',sizeGuide:'Как выбрать размер',
 add:'Добавить в корзину',addS:'В корзину',pick:'Выберите размер',askAvail:'Спросить о наличии',askFit:'Примерить в магазине',share:'Поделиться',
 aDesc:'Описание',a3:'Материал',compAsk:'Материал этой вещи уточните у продавца.',askTg:'Написать в Telegram',
 a1:'Доставка и оплата',a1p:'Доставляем по Андижану. Срок и стоимость доставки подтвердит продавец.',
 a4p:'Оплата: наличные, карта, Click или перевод. Размер лучше уточнить до заказа: напишите нам в Telegram.',a2:'Примерка и самовывоз',
 inLooks:'В образах',also:'Смотрите также',rangeNote:'Точная цена зависит от выбранной модели. Продавец подтвердит стоимость.',
 details:'Подробнее',close:'Закрыть',prev:'Предыдущее фото',next:'Следующее фото',zoom:'Увеличить',
 wishOn:'Добавить в избранное',wishOff:'Убрать из избранного',wishAdded:'Добавлено в избранное',wishRemoved:'Убрано из избранного',
 eSize:'Выберите размер.',eModel:'Выберите модель по фото.',eColor:'Выберите цвет.',eSizeGone:'В этом цвете нет выбранного размера. Выберите размер заново.',eCombo:'Такого сочетания нет. Проверьте размер и цвет.',
 added:'Добавлено в корзину',copied:'Скопировано',copyFail:'Не удалось скопировать',copiedLink:'Описание и ссылка скопированы',copiedDesc:'Описание вещи скопировано',copiedOrder:'Текст заказа скопирован',
 lkH:'Образы целиком',lkP:'Готовые сочетания из вещей магазина. Откройте образ, выберите размер каждой вещи и уберите то, что не нужно.',
 comboH:'Сочетания из каталога',comboP:'У этих сочетаний нет общего фото, поэтому вещи показаны по отдельности.',comboNote:'Общего фото этого сочетания нет: вещи показаны по отдельности.',
 lookAlt:'Образ «{n}»',swapNote:'На фото: {a}',colNote:'На фото цвет: {c}',pickShort:'не выбран',lRemove:'Убрать из образа',lReturn:'Вернуть в образ',lChoose:'Размер и цвет',inLook:'В образе',replace:'Заменить на',
 notInPhoto:'Этой вещи нет на фото',
 lkCount:'Выбрано вещей: {a} из {b}',total:'Итого',lkMiss:'Выберите размер или цвет',lAdd:'Добавить выбранное в корзину',lNone:'В образе не осталось вещей',lAsk:'Спросить об образе',
 lReset:'Вернуть как было',lResetOk:'Образ возвращён к исходному',lkHint:'Нажмите на точку на фото или настройте вещи в списке. Размер у каждой вещи свой.',lkHintC:'Настройте вещи в списке. Размер у каждой вещи свой.',
 lNeedSize:'Выберите размер: {p}',lkNeed:'Выберите размер для каждой вещи',lAdded:'В корзину добавлено вещей: {n}',qLook:'Здравствуйте, BILCEE! Интересует образ «{n}» с сайта. Есть ли в наличии?',
 o_uni:'В университет',o_work:'На работу',o_everyday:'На каждый день',o_meeting:'На встречу',
 less:'Меньше',more:'Больше',done:'Готово',edit:'Изменить',remove:'Удалить',removed:'Удалено: {p}',undo:'Вернуть',cleared:'Корзина очищена',
 totalEst:'Итого, ориентировочно',totalConf:'Из них точная сумма',qCart:'Здравствуйте, BILCEE! Подскажите, есть ли в наличии:',
 noStorage:'Браузер не разрешает сохранять данные. Корзина работает, пока открыта эта вкладка.',empty:'В корзине пока пусто.',emptyB:'Перейти в каталог',
 drawerNote:'Доставка по Андижану. Оплата: наличные, карта, Click, перевод.',checkout:'Оформить заказ',continue:'Продолжить покупки',clear:'Очистить корзину',
 mQty:'Количество',mPrice:'Цена',mSum:'Сумма',mToConfirm:'цена уточняется',mAskModel:'модель уточнить',mAskColor:'цвет уточнить',
 coT:'Оформление заказа',coLead:'Заполните контакты и способ получения. На следующем шаге вы увидите готовый текст заказа и сами отправите его в магазин.',
 name:'Имя',phone:'Телефон',addr:'Адрес доставки',how:'Как получить заказ',how1:'Доставим по Андижану после подтверждения',how2:'ул. Фуркат, 211 · 09:00–24:00',
 mDelivery:'Доставка',mPickup:'Самовывоз из магазина',note:'Комментарий',optional:'необязательно',coNext:'Проверить заказ',
 coPrivacy:'Имя, телефон и адрес не сохраняются в браузере и никуда не отправляются без вашего действия.',yourOrder:'Ваш заказ',
 sumPickup:'Самовывоз: магазин BILCEE, ул. Фуркат, 211 (ориентир: рынок Конечка).',sumDelivery:'Доставка по Андижану. Стоимость доставки подтвердит продавец.',sumConfirm:'Наличие и итоговую сумму подтверждает продавец.',editCart:'Изменить корзину',delivAsk:'Район и стоимость доставки подтвердит продавец.',
 eName:'Введите ваше имя.',eNameC:'В имени могут быть только буквы, пробел, дефис и апостроф.',ePhone:'Введите номер телефона полностью.',ePhoneC:'В номере могут быть только цифры, пробелы, скобки и дефисы.',ePhoneL:'В номере должно быть 9 цифр после +998.',eAddr:'Введите адрес доставки.',
 odH:'Заказ собран. Осталось отправить.',odP:'Проверьте текст. Отправьте заказ в магазин кнопкой ниже или откройте чат BILCEE в Telegram: текст вставится в поле сообщения. Заказ считается отправленным, только когда вы сами его отправите.',
 odShare:'Добавить в сообщение моё имя, телефон и адрес',odMsgA:'Текст заказа',odLong:'Сообщение длинное. Мы скопируем текст: вставьте его в чат, когда откроется Telegram.',
 tgGo:'Продолжить в Telegram',tgCopy:'Скопировать заказ',odFallback:'Если Telegram не открылся, скопируйте заказ и напишите {u} или позвоните {p}.',
 odOpened:'Telegram открыт',odOpenedP:'Мы не знаем, отправили ли вы сообщение. Корзина сохранена. Продавец подтвердит наличие и сумму в чате.',odSent:'Я отправил сообщение — очистить корзину',
 odDoneH:'Спасибо',odDoneP:'Корзина очищена. Продавец ответит вам в Telegram: заказ считается принятым после его подтверждения.',again:'Вернуться в каталог',odBack:'Изменить контакты',
 mHello:'Здравствуйте, BILCEE!',mIntro:'Хочу оформить заказ с сайта.',mTotal:'Товары итого',mMethod:'Способ получения',mContactLater:'Контакты сообщу в чате.',mPlease:'Пожалуйста, подтвердите наличие.',
 qAvail:'Здравствуйте, BILCEE! Интересует: {p}.',qAvailSize:'Размер {s} есть в наличии?',qFit:'Здравствуйте, BILCEE! Хочу примерить в магазине: {p}.',qFitSize:'Размер {s} есть?',
 qSize:'Здравствуйте, BILCEE! Хочу заказать: {p}.',qSizeMine:'Обычно ношу {s}.',qSizeEnd:'Какой размер посоветуете?',qSizeGen:'Здравствуйте, BILCEE! Помогите подобрать размер.',qFitClose:'Люблю посадку по фигуре.',qFitRelaxed:'Люблю свободную посадку.',
 mgrTag:'Демонстрация · данные покупателя выдуманы',mgrH:'Так заказ придёт продавцу',mgrP:'Сейчас покупатель сам отправляет готовый текст в Telegram. Следующий шаг — бот: заказ приходит продавцу карточкой с кнопками, без переписывания и уточнений.',
 mgrB1:'Модель, цвет, размер и количество уже в заказе: меньше повторяющихся вопросов.',mgrB2:'Цена и сумма считаются по каталогу: меньше путаницы в переписке.',mgrB3:'Образ продаётся целиком: покупатель видит все вещи и общую сумму.',
 mgrB4:'Ссылкой на вещь или образ можно делиться в Telegram и Instagram.',mgrB5:'Сайт ведёт и в чат, и в магазин: адрес, часы и запрос на примерку под рукой.',
 mgrHyp:'Это ожидаемая польза, а не измеренный результат: цифр продаж у этого демо нет.',mgrNextH:'Что нужно для рабочей версии',
 mgrN1:'Бот BILCEE в Telegram и сервер, который проверяет заказ и цены.',mgrN2:'Номер заказа и история заказов в базе.',mgrN3:'Остатки по размерам и цветам, которые продавец обновляет из Telegram.',mgrN4:'Кнопки продавца меняют статус, покупатель получает ответ.',
 tgH:'Telegram продавца',mgrBot:'заказы',mgrSim:'симуляция, ничего не отправляется',tgNew:'Новый заказ',mgrExample:'пример',tgAcc:'Принять',mgrClar:'Уточнить',tgNo:'Нет в наличии',mgrReady:'Готов к выдаче',mgrDone:'Завершён',
 mgrSt_accept:'Статус: принят',mgrCust_accept:'Покупатель увидел бы: «Заказ принят, продавец свяжется с вами».',mgrSt_clarify:'Статус: нужно уточнение',mgrCust_clarify:'Покупатель увидел бы: «Продавец напишет вам, чтобы уточнить детали».',
 mgrSt_out:'Статус: нет в наличии',mgrCust_out:'Покупатель увидел бы: «Этой вещи сейчас нет. Продавец предложит замену».',mgrSt_ready:'Статус: готов к выдаче',mgrCust_ready:'Покупатель увидел бы: «Заказ собран и ждёт вас».',
 mgrSt_done:'Статус: завершён',mgrCust_done:'Заказ закрыт и остаётся в истории.',mgrName:'Тестовый покупатель',mgrAddr:'Андижан, тестовый адрес, 1',mgrComment:'Позвоните после 18:00 (пример)',
 fitH:'Хотите примерить?',fitP:'Выберите вещь и размер: мы подготовим вопрос продавцу. Это запрос, а не бронь.',fitWhat:'Вещь',fitAny:'Подскажут на месте',fitB:'Спросить о примерке',fitN:'Вещь отложат только после ответа продавца.',
 savedEmpty:'Здесь появятся вещи, которые вы отметите сердечком.',recent:'Вы недавно смотрели',recentClear:'Очистить историю просмотров',recentCleared:'История очищена',
 zOuter:'Верхняя одежда',zKnit:'Трикотаж',zTrousers:'Джинсы',zShoes:'Обувь',zNone:'Размеры не сохранены.',zLead:'Отметьте размеры, которые носите обычно. Мы выделим их в каталоге и в образах.',
 zLocal:'Размеры хранятся только на этом устройстве.',zClear:'Очистить размеры',zCleared:'Размеры очищены',
 gLead:'Точных мерок каждой вещи на сайте пока нет, поэтому надёжнее всего спросить продавца. Чтобы он ответил быстро, снимите четыре мерки:',
 g1:'Обхват груди: по самым выступающим точкам, лента горизонтально.',g2:'Обхват талии: там, где носите пояс джинсов.',g3:'Рост.',g4:'Для обуви: длина стопы от пятки до большого пальца.',
 gFit:'Какую посадку вы любите?',gFit0:'Не важно',gFit1:'По фигуре',gFit2:'Свободнее',gNoChart:'По росту и весу точный размер не определить: продавец сверит ваши мерки с вещью в магазине.',gAsk:'Спросить про размер в Telegram',
 styLead:'Простой подбор по правилам: мы сравниваем ваши ответы с образами из каталога.',styStep:'Вопрос {a} из {b}',styQ0:'Куда собираетесь?',styQ1:'Какой стиль ближе?',styQ2:'Какие цвета предпочитаете?',styQ3:'Бюджет на образ',
 y_smart:'Смарт-кэжуал',y_minimal:'Минимализм',y_relaxed:'Расслабленный',n_black:'Чёрный',n_navy:'Тёмно-синий',n_grey:'Серый',n_any:'Без предпочтений',
 upTo:'До {n}',noLimit:'Без ограничения',back:'Назад',styRes:'Вам подойдёт',styNone:'Точного совпадения нет',styNoneP:'Посмотрите все образы: каждый можно настроить под себя.',
 styRule:'Подбор по простым правилам, без искусственного интеллекта.',styWhy:'Почему подошёл',styOver:'Дороже выбранного бюджета на {n}.',
 stySzNone:'Сохраните свои размеры, и мы покажем, есть ли они в этих вещах.',stySzBad:'Вашего размера нет в',stySzOk:'Ваши размеры есть во всех вещах образа (наличие подтвердит продавец).',styAgain:'Пройти заново',
 nfH:'Страница не найдена',nfP:'Возможно, вещь убрали из каталога или ссылка неполная.'},
uz:{cur:"so'm",demoTag:'demo',skip:"Asosiy qismga o'tish",langA:'Til',
 catalog:'Katalog',looks:'Obrazlar',store:"Do'kon",cart:'Savat',saved:'Saqlanganlar',savedS:'Saqlangan',
 season:'Turkiya va Xitoydan erkaklar kiyimi',heroAlt:"BILCEE to'q ko'k puxovigi: kapyushonli, ichki qismi naqshli",
 heroB1:"Katalogni ko'rish",heroB2:'Tayyor obrazlar',f1:"Andijon bo'ylab yetkazib berish",f1s:"Andijon bo'ylab",
 catsH:"Bo'limlar",c_outer:'Ustki kiyim',c_knit:'Trikotaj',c_shim:'Shim va jinsi',c_shoes:'Poyabzal',
 items:n=>n+' ta kiyim',nModels:n=>n+' ta model',nColors:n=>n+' ta rang',
 sigH:"O'z obrazingizni yarating",sigP:"Rasmdagi nuqtani bosing: kiyim va narxini ko'rasiz. Obrazda har bir kiyimning o'lchami va rangini o'zgartirish, keraksizini olib tashlash va jami summani darhol ko'rish mumkin.",
 lookTotal:"To'liq obraz",allLooks:'Barcha obrazlar',lCustom:'Obrazni sozlash',featH:'Katalogdan',featAll:n=>'To‘liq katalog: '+n+' ta kiyim',
 asSizeH:"O'lchamlaringiz",asSizeP:"Ustki kiyim, trikotaj, jinsi va poyabzal o'lchamlarini saqlang. Sayt ularni har bir kiyimda va obrazlarda belgilab ko'rsatadi.",asSizeB:"O'lchamlarni saqlash",asSizeB2:"O'lchamlarni o'zgartirish",
 styH:'Sizga mos obrazni topamiz',asStyP:"To'rtta qisqa savol: qayerga, qaysi uslubda, qanday ranglar va byudjet. Javobda katalogdagi obrazlar narxlari bilan.",asStyB:'Obraz tanlash',stylist:'Obraz tanlash',
 storeAlt:"Kechki BILCEE do'koni: yonib turgan yozuv va vitrinalar",stT:"Andijondagi BILCEE do'koni",stL:"Kelib kiyib ko'ring: o'lchamni joyida tanlab beramiz.",
 st1:'Manzil',st1b:"Mo'ljal",st2:'Ish vaqti',st6:'Yetkazib berish',st5:"To'lov",st5v:"Naqd, karta, Click, o'tkazma",daily:'Har kuni',
 stTel2:'Qo‘shimcha telefon',stCh:'Telegram kanal',coopTel:'Optom: telefon',
 callB:"Qo'ng'iroq qilish",stB:'Telegramda yozish',mapB:'Xaritadan topish',copyAddr:'Manzilni nusxalash',copiedAddr:'Manzil nusxalandi',qHello:'Assalomu alaykum, BILCEE! Saytdan yozyapman.',
 ftOrder:'Buyurtma',ftMore:'Xizmatlar',coop:'Optom',mySizes:"Mening o'lchamlarim",mgrLink:"Do'kon egasi uchun demo",
 fine:"BILCEE uchun namoyish sayti, do'konning rasmiy sayti emas. Narx va mavjudlikni sotuvchi tasdiqlaydi. Buyurtma do'konga faqat siz uni o'zingiz yuborganingizda boradi.",
 allCats:'Hammasi',cats:"Bo'limlar",search:'Qidiruv',searchPh:'Puxovik, sviter, jinsi…',filters:"O'lcham va rang",sortL:'Saralash',
 s_new:'Tavsiya etamiz',s_up:'Avval arzonlari',s_down:'Avval qimmatlari',fClothes:"Kiyim o'lchami",fTrousers:"Jinsi o'lchami",fShoes:"Poyabzal o'lchami",
 color:'Rang',colors:'Ranglar',size:"O'lcham",rmFilter:'Filtrni olib tashlash',resetAll:'Hammasini tozalash',noRes:'Hech narsa topilmadi',noResP:"Boshqa so'z bilan qidiring yoki bo'limni to'liq oching.",
 zoomA:'{n} tadan {k}-rasmni kattalashtirish',repNote:"Bu rangdagi ({c}) rasm hozircha yo'q: modelning boshqa ranglari ko'rsatilgan. Aniq rangni sotuvchidan so'rang.",
 mModel:'Model',pickModel:'rasmdan tanlang',yours:'sizniki',mineNA:"Bu kiyimda sizning {s} o'lchamingiz yo'q.",stockNote:"O'lcham mavjudligini sotuvchi tasdiqlaydi.",sizeGuide:"O'lchamni qanday tanlash",
 add:"Savatga qo'shish",addS:'Savatga',pick:"O'lchamni tanlang",askAvail:"Mavjudligini so'rash",askFit:"Do'konda kiyib ko'rish",share:'Ulashish',
 aDesc:'Tavsif',a3:'Material',compAsk:"Bu kiyimning materialini sotuvchidan so'rang.",askTg:'Telegramda yozish',
 a1:"Yetkazib berish va to'lov",a1p:"Andijon bo'ylab yetkazib beramiz. Muddati va narxini sotuvchi tasdiqlaydi.",
 a4p:"To'lov: naqd, karta, Click yoki o'tkazma. O'lchamni buyurtmadan oldin aniqlab olgan ma'qul: bizga Telegramda yozing.",a2:"Kiyib ko'rish va olib ketish",
 inLooks:'Obrazlarda',also:"Yana ko'ring",rangeNote:"Aniq narx tanlangan modelga bog'liq. Sotuvchi narxni tasdiqlaydi.",
 details:'Batafsil',close:'Yopish',prev:'Oldingi rasm',next:'Keyingi rasm',zoom:'Kattalashtirish',
 wishOn:"Saqlanganlarga qo'shish",wishOff:'Saqlanganlardan olib tashlash',wishAdded:"Saqlanganlarga qo'shildi",wishRemoved:'Saqlanganlardan olib tashlandi',
 eSize:"O'lchamni tanlang.",eModel:'Rasmdan modelni tanlang.',eColor:'Rangni tanlang.',eSizeGone:"Bu rangda tanlangan o'lcham yo'q. O'lchamni qaytadan tanlang.",eCombo:"Bunday variant yo'q. O'lcham va rangni tekshiring.",
 added:"Savatga qo'shildi",copied:'Nusxalandi',copyFail:"Nusxalab bo'lmadi",copiedLink:'Tavsif va havola nusxalandi',copiedDesc:'Kiyim tavsifi nusxalandi',copiedOrder:'Buyurtma matni nusxalandi',
 lkH:"To'liq obrazlar",lkP:"Obrazni tanlang. Har bir kiyim uchun o'lchamni alohida belgilashingiz va keraksizini olib tashlashingiz mumkin.",
 comboH:"Katalogdan uyg'unliklar",comboP:"Bu uyg'unliklarning umumiy rasmi yo'q, shuning uchun kiyimlar alohida ko'rsatilgan.",comboNote:"Bu uyg'unlikning umumiy rasmi yo'q: kiyimlar alohida ko'rsatilgan.",
 lookAlt:'«{n}» obrazi',swapNote:'Rasmda: {a}',colNote:'Rasmdagi rang: {c}',pickShort:'tanlanmagan',lRemove:'Obrazdan olib tashlash',lReturn:'Obrazga qaytarish',lChoose:"O'lcham va rang",inLook:'Obrazda',replace:'Almashtirish',
 notInPhoto:"Bu kiyim rasmda yo'q",
 lkCount:'Tanlangan kiyimlar: {b} tadan {a} ta',total:'Jami',lkMiss:"Rang yoki o'lchamni tanlang",lAdd:"Tanlanganlarni savatga qo'shish",lNone:'Obrazda kiyim qolmadi',lAsk:"Obraz haqida so'rash",
 lReset:'Avvalgi holatga qaytarish',lResetOk:'Obraz dastlabki holatiga qaytarildi',lkHint:"Rasmdagi nuqtani bosing yoki ro'yxatdagi kiyimlarni sozlang. Har bir kiyimning o'lchami alohida.",lkHintC:"Ro'yxatdagi kiyimlarni sozlang. Har bir kiyimning o'lchami alohida.",
 lNeedSize:"O'lchamni tanlang: {p}",lkNeed:"Har bir kiyim uchun o'lchamni tanlang",lAdded:"Savatga {n} ta kiyim qo'shildi",qLook:"Assalomu alaykum, BILCEE! Saytdagi «{n}» obrazi qiziqtiryapti. Mavjudmi?",
 o_uni:'Universitetga',o_work:'Ishga',o_everyday:'Har kunga',o_meeting:'Uchrashuvga',
 less:'Kamaytirish',more:"Ko'paytirish",done:'Tayyor',edit:"O'zgartirish",remove:"O'chirish",removed:"O'chirildi: {p}",undo:'Qaytarish',cleared:'Savat tozalandi',
 totalEst:'Jami, taxminan',totalConf:'Shundan aniq summa',qCart:'Assalomu alaykum, BILCEE! Quyidagilar mavjudmi:',
 noStorage:"Brauzer ma'lumotni saqlashga ruxsat bermayapti. Savat shu sahifa ochiq turguncha ishlaydi.",empty:"Savat hozircha bo'sh.",emptyB:"Katalogga o'tish",
 drawerNote:"Andijon bo'ylab yetkazib berish. To'lov: naqd, karta, Click, o'tkazma.",checkout:'Buyurtma berish',continue:'Xaridni davom ettirish',clear:'Savatni tozalash',
 mQty:'Soni',mPrice:'Narxi',mSum:'Summa',mToConfirm:'narx aniqlanadi',mAskModel:'model aniqlanadi',mAskColor:'rang aniqlanadi',
 coT:'Buyurtmani rasmiylashtirish',coLead:"Aloqa ma'lumotlari va qabul qilish usulini kiriting. Keyingi qadamda tayyor buyurtma matnini ko'rasiz va uni do'konga o'zingiz yuborasiz.",
 name:'Ism',phone:'Telefon',addr:'Yetkazib berish manzili',how:'Buyurtmani qanday olasiz',how1:"Tasdiqlangach, Andijon bo'ylab yetkazamiz",how2:"Furqat ko'chasi 211 · 09:00–24:00",
 mDelivery:'Yetkazib berish',mPickup:"Do'kondan olib ketish",note:'Izoh',optional:'ixtiyoriy',coNext:'Buyurtmani tekshirish',
 coPrivacy:'Ism, telefon va manzil brauzerda saqlanmaydi va sizning harakatingizsiz hech qayerga yuborilmaydi.',yourOrder:'Buyurtmangiz',
 sumPickup:"Olib ketish: BILCEE do'koni, Furqat ko'chasi 211 (mo'ljal: Konechka bozorchasi).",sumDelivery:"Andijon bo'ylab yetkazib berish. Yetkazib berish narxini sotuvchi tasdiqlaydi.",sumConfirm:'Mavjudligi va yakuniy summani sotuvchi tasdiqlaydi.',editCart:"Savatni o'zgartirish",delivAsk:'Hudud va yetkazib berish narxini sotuvchi tasdiqlaydi.',
 eName:'Ismingizni kiriting.',eNameC:"Ismda faqat harf, bo'sh joy, defis va apostrof bo'lishi mumkin.",ePhone:"Telefon raqamingizni to'liq kiriting.",ePhoneC:"Raqamda faqat raqam, bo'sh joy, qavs va defis bo'lishi mumkin.",ePhoneL:"Telefon raqami +998 dan keyin 9 ta raqamdan iborat bo'lishi kerak.",eAddr:'Yetkazib berish manzilini kiriting.',
 odH:'Buyurtma tayyor. Endi yuborish qoldi.',odP:"Matnni tekshiring. Buyurtmani pastdagi tugma bilan do'konga yuboring yoki BILCEE Telegram chatini oching: matn xabar maydoniga qo'yiladi. Buyurtma faqat siz uni o'zingiz yuborganingizda yuborilgan hisoblanadi.",
 odShare:"Xabarga ismim, telefonim va manzilimni qo'shish",odMsgA:'Buyurtma matni',odLong:"Xabar uzun. Matnni nusxalaymiz: Telegram ochilgach, uni chatga qo'ying.",
 tgGo:'Telegramda davom etish',tgCopy:'Buyurtma matnini nusxalash',odFallback:"Telegram ochilmasa, buyurtmani nusxalab, {u} ga yozing yoki {p} raqamiga qo'ng'iroq qiling.",
 odOpened:'Telegram ochildi',odOpenedP:'Xabarni yuborganingizni biz bilmaymiz. Savat saqlab qolindi. Sotuvchi mavjudligi va summani chatda tasdiqlaydi.',odSent:'Xabarni yubordim — savatni tozalash',
 odDoneH:'Rahmat',odDoneP:'Savat tozalandi. Sotuvchi sizga Telegramda javob beradi: buyurtma u tasdiqlagandan keyin qabul qilingan hisoblanadi.',again:'Katalogga qaytish',odBack:"Aloqa ma'lumotlarini o'zgartirish",
 mHello:'Assalomu alaykum, BILCEE!',mIntro:'Sayt orqali buyurtma bermoqchiman.',mTotal:'Mahsulotlar jami',mMethod:'Qabul qilish usuli',mContactLater:"Aloqa ma'lumotlarimni chatda yozaman.",mPlease:'Iltimos, mahsulotlarning mavjudligini tasdiqlang.',
 qAvail:'Assalomu alaykum, BILCEE! Meni qiziqtiryapti: {p}.',qAvailSize:"{s} o'lchami mavjudmi?",qFit:"Assalomu alaykum, BILCEE! Do'konda kiyib ko'rmoqchiman: {p}.",qFitSize:"{s} o'lchami mavjudmi?",
 qSize:'Assalomu alaykum, BILCEE! Buyurtma qilmoqchiman: {p}.',qSizeMine:"Odatda {s} o'lcham kiyaman.",qSizeEnd:"Qaysi o'lchamni tavsiya qilasiz?",qSizeGen:"Assalomu alaykum, BILCEE! O'lcham tanlashda yordam bering.",qFitClose:'Menga gavdaga mos turadigan kiyim yoqadi.',qFitRelaxed:'Menga erkinroq kiyim yoqadi.',
 mgrTag:"Namoyish · xaridor ma'lumotlari o'ylab topilgan",mgrH:'Buyurtma sotuvchiga shunday keladi',mgrP:"Hozir xaridor tayyor matnni Telegramga o'zi yuboradi. Keyingi qadam — bot: buyurtma sotuvchiga tugmali kartochka bo'lib keladi, qayta yozish va aniqlashtirishlarsiz.",
 mgrB1:"Model, rang, o'lcham va soni buyurtmada tayyor: takroriy savollar kamayadi.",mgrB2:"Narx va summa katalog bo'yicha hisoblanadi: yozishmada chalkashlik kamayadi.",mgrB3:"Obraz to'liq sotiladi: xaridor barcha kiyimlarni va umumiy summani ko'radi.",
 mgrB4:'Kiyim yoki obraz havolasini Telegram va Instagramda ulashish mumkin.',mgrB5:"Sayt chatga ham, do'konga ham olib boradi: manzil, ish vaqti va kiyib ko'rish so'rovi qo'l ostida.",
 mgrHyp:"Bu kutilayotgan foyda, o'lchangan natija emas: bu demoda savdo raqamlari yo'q.",mgrNextH:'Ishchi versiya uchun nima kerak',
 mgrN1:'Telegramda BILCEE boti va buyurtma hamda narxlarni tekshiradigan server.',mgrN2:'Buyurtma raqami va buyurtmalar tarixi bazada.',mgrN3:"Sotuvchi Telegramdan yangilaydigan o'lcham va ranglar bo'yicha qoldiqlar.",mgrN4:"Sotuvchi tugmalari holatni o'zgartiradi, xaridor javob oladi.",
 tgH:'Sotuvchining Telegrami',mgrBot:'buyurtmalar',mgrSim:'simulyatsiya, hech narsa yuborilmaydi',tgNew:'Yangi buyurtma',mgrExample:'namuna',tgAcc:'Qabul qilish',mgrClar:'Aniqlashtirish',tgNo:'Mavjud emas',mgrReady:'Olib ketishga tayyor',mgrDone:'Yakunlandi',
 mgrSt_accept:'Holat: qabul qilindi',mgrCust_accept:"Xaridor ko'rardi: «Buyurtma qabul qilindi, sotuvchi siz bilan bog'lanadi».",mgrSt_clarify:'Holat: aniqlashtirish kerak',mgrCust_clarify:"Xaridor ko'rardi: «Sotuvchi tafsilotlarni aniqlash uchun sizga yozadi».",
 mgrSt_out:'Holat: mavjud emas',mgrCust_out:"Xaridor ko'rardi: «Bu kiyim hozir yo'q. Sotuvchi boshqasini taklif qiladi».",mgrSt_ready:'Holat: olib ketishga tayyor',mgrCust_ready:"Xaridor ko'rardi: «Buyurtma tayyor va sizni kutmoqda».",
 mgrSt_done:'Holat: yakunlandi',mgrCust_done:'Buyurtma yopildi va tarixda qoladi.',mgrName:'Sinov xaridori',mgrAddr:'Andijon, sinov manzili, 1',mgrComment:"Soat 18:00 dan keyin qo'ng'iroq qiling (namuna)",
 fitH:"Kiyib ko'rmoqchimisiz?",fitP:"Kiyim va o'lchamni tanlang: sotuvchiga savol tayyorlaymiz. Bu so'rov, bron emas.",fitWhat:'Kiyim',fitAny:'Joyida tanlab berishadi',fitB:"Kiyib ko'rish haqida so'rash",fitN:"Kiyim faqat sotuvchi javob bergandan keyin olib qo'yiladi.",
 savedEmpty:"Yurakcha bilan belgilagan kiyimlaringiz shu yerda paydo bo'ladi.",recent:"Yaqinda ko'rganlaringiz",recentClear:"Ko'rishlar tarixini tozalash",recentCleared:'Tarix tozalandi',
 zOuter:'Ustki kiyim',zKnit:'Trikotaj',zTrousers:'Jinsi',zShoes:'Poyabzal',zNone:"O'lchamlar saqlanmagan.",zLead:"Odatda kiyadigan o'lchamlaringizni belgilang. Ularni katalogda va obrazlarda ajratib ko'rsatamiz.",
 zLocal:"O'lchamlar faqat shu qurilmada saqlanadi.",zClear:"O'lchamlarni tozalash",zCleared:"O'lchamlar tozalandi",
 gLead:"Saytda har bir kiyimning aniq o'lchovlari hozircha yo'q, shuning uchun eng ishonchlisi sotuvchidan so'rash. U tez javob berishi uchun to'rtta o'lchovni oling:",
 g1:"Ko'krak aylanasi: eng chiqib turgan nuqtalardan, lenta gorizontal holda.",g2:'Bel aylanasi: jinsi kamari turadigan joydan.',g3:"Bo'yingiz.",g4:'Poyabzal uchun: tovondan bosh barmoq uchigacha oyoq uzunligi.',
 gFit:'Kiyim qanday turishini yoqtirasiz?',gFit0:"Farqi yo'q",gFit1:'Gavdaga mos',gFit2:'Erkinroq',gNoChart:"Bo'y va vazn bo'yicha aniq o'lchamni aytib bo'lmaydi: sotuvchi o'lchovlaringizni do'kondagi kiyim bilan solishtiradi.",gAsk:"O'lcham haqida Telegramda so'rash",
 styLead:"Qoidalar bo'yicha oddiy tanlov: javoblaringizni katalogdagi obrazlar bilan solishtiramiz.",styStep:'{b} tadan {a}-savol',styQ0:'Qayerga kiyasiz?',styQ1:'Qaysi uslub yaqinroq?',styQ2:"Qaysi ranglarni afzal ko'rasiz?",styQ3:'Obraz uchun byudjet',
 y_smart:'Smart-kejual',y_minimal:'Minimalizm',y_relaxed:'Erkin',n_black:'Qora',n_navy:"To'q ko'k",n_grey:'Kulrang',n_any:"Farqi yo'q",
 upTo:'{n} gacha',noLimit:'Cheklovsiz',back:'Orqaga',styRes:'Sizga mos keladi',styNone:"Aniq mos keladigani yo'q",styNoneP:"Barcha obrazlarni ko'ring: har birini o'zingizga moslab sozlash mumkin.",
 styRule:"Oddiy qoidalar bo'yicha tanlov, sun'iy intellektsiz.",styWhy:'Nega mos',styOver:'Tanlangan byudjetdan {n} qimmat.',
 stySzNone:"O'lchamlaringizni saqlang, biz ular bu kiyimlarda bor-yo'qligini ko'rsatamiz.",stySzBad:"Sizning o'lchamingiz yo'q",stySzOk:"O'lchamlaringiz obrazdagi barcha kiyimlarda bor (mavjudligini sotuvchi tasdiqlaydi).",styAgain:'Qaytadan boshlash',
 nfH:'Sahifa topilmadi',nfP:"Kiyim katalogdan olib tashlangan yoki havola to'liq emas bo'lishi mumkin."}
};

/* ================= HELPERS ================= */
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const NB=' ';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Uzbek apostrophes: o‘ g‘ get U+2018, the tutuq belgisi gets U+2019 (both are in the embedded fonts) */
const uzq=s=>s.replace(/([OoGg])'/g,'$1‘').replace(/'/g,'’');
const RM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const DESK=()=>innerWidth>=1000;
const by=id=>P.find(p=>p.id===id);
const lookBy=id=>LOOKS.find(l=>l.id===id);
const sizesOf=(p,color)=>(p.sizesBy&&p.sizesBy[color])||p.sizes;

/* ================= APPLICATION STATE ================= */
const KEY='bilcee-demo-1', SKEY='bilcee-demo-1-session';
const S={lang:null,visited:false,cart:[],saved:[],recent:[],sizes:{outer:'',knit:'',trousers:'',shoes:''},
  filters:{cat:'',size:'',color:'',sort:'rec',q:'',open:false},
  sel:{},      /* product page choices per product: {color,vid,size} */
  looks:{},    /* outfit configurations per look */
  draft:{name:'',phone:'',method:'delivery',address:'',comment:'',err:{},tried:false},  /* checkout: memory only */
  order:null,  /* prepared (not sent) order: structured ids only */
  share:false, /* customer chose to add contacts to the Telegram text */
  tgOpened:false,
  mgr:{status:'new'},
  sty:{step:0,a:{}},
  editKey:null, storage:true};

/* ================= STORAGE (validated, never trusted) ================= */
const LS={
  get(k,ss){try{const v=(ss?sessionStorage:localStorage).getItem(k);return v==null?null:JSON.parse(v)}catch(e){return null}},
  set(k,v,ss){try{(ss?sessionStorage:localStorage).setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
function cleanLine(l){
  if(!l||typeof l!=='object')return null;
  const p=by(l.pid);if(!p)return null;
  const color=p.colors.includes(l.color)?l.color:'';
  const vid=p.models&&p.models.some(m=>m.id===l.vid)?l.vid:'';
  const size=String(l.size==null?'':l.size);
  if(!sizesOf(p,color).includes(size))return null;
  let q=Math.floor(Number(l.qty));if(!(q>=1))q=1;if(q>20)q=20;
  return {pid:p.id,vid,color,size,qty:q};
}
function load(){
  let d=LS.get(KEY);
  if(!d||typeof d!=='object')d={};
  S.lang=(d.lang==='uz'||d.lang==='ru')?d.lang:null;S.visited=!!d.visited;
  S.cart=[];(Array.isArray(d.cart)?d.cart:[]).forEach(l=>{const v=cleanLine(l);if(v)mergeLine(v)});
  const ids=a=>[...new Set((Array.isArray(a)?a:[]).filter(x=>typeof x==='string'&&by(x)))];
  S.saved=ids(d.saved).slice(0,40);S.recent=ids(d.recent).slice(0,8);
  const sz=d.sizes&&typeof d.sizes==='object'?d.sizes:{};
  ['outer','knit'].forEach(k=>S.sizes[k]=CL.includes(sz[k])?sz[k]:'');S.sizes.trousers=TR.includes(String(sz.trousers))?String(sz.trousers):'';
  S.sizes.shoes=SH.includes(String(sz.shoes))?String(sz.shoes):'';
  const ss=LS.get(SKEY,1);
  if(ss&&typeof ss==='object'){
    if(ss.filters&&typeof ss.filters==='object'){const f=ss.filters;
      if(CATS.includes(f.cat))S.filters.cat=f.cat;if([...CL,...SH,...TR].includes(f.size))S.filters.size=f.size;
      if(COL[f.color])S.filters.color=f.color;if(['rec','up','down'].includes(f.sort))S.filters.sort=f.sort;
      if(typeof f.q==='string')S.filters.q=f.q.slice(0,60)}
    if(ss.looks&&typeof ss.looks==='object')for(const id in ss.looks){const L=lookBy(id),c=ss.looks[id];
      if(!L||!c||typeof c.slots!=='object')continue;const cfg=lcfg(id);cfg.edited=!!c.edited;
      L.slots.forEach(s=>{const v=c.slots[s.k];if(!v)return;const ok=[s.pid,...(s.alts||[])];if(!ok.includes(v.pid))return;const p=by(v.pid);
        const color=p.colors.includes(v.color)?v.color:'';const size=sizesOf(p,color).includes(String(v.size))?String(v.size):'';
        cfg.slots[s.k]={pid:p.id,on:v.on!==false,color,vid:'',size}})}}
}
function save(){
  S.storage=LS.set(KEY,{v:1,lang:S.lang,visited:S.visited,cart:S.cart,saved:S.saved,recent:S.recent,sizes:S.sizes});
  LS.set(SKEY,{filters:{cat:S.filters.cat,size:S.filters.size,color:S.filters.color,sort:S.filters.sort,q:S.filters.q},looks:S.looks},1);
}

/* ================= TRANSLATION ================= */
function t(k,v){let s=T[S.lang||'ru'][k];if(s==null)s=T.ru[k];if(s==null)return k;
  if(typeof s==='function')return s(v);
  return v?s.replace(/\{(\w+)\}/g,(m,a)=>v[a]!=null?v[a]:m):s}
const nm=o=>o[S.lang||'ru'];
const colName=c=>c?COL[c][S.lang||'ru']:'';
const modelName=(p,vid)=>{const i=p.models?p.models.findIndex(m=>m.id===vid):-1;return i<0?'':'№'+NB+(i+1)+' — '+p.models[i][S.lang||'ru']};

/* ================= PRICING (the only place prices are calculated) ================= */
const num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,NB);
const money=n=>num(n)+NB+t('cur');
function priceOf(p,vid){const m=p.models&&p.models.find(x=>x.id===vid);
  if(m&&m.price)return {min:m.price,max:m.price};
  return {min:p.price,max:p.priceTo||p.price}}
const lineSum=l=>{const r=priceOf(by(l.pid),l.vid);return {min:r.min*l.qty,max:r.max*l.qty}};
function totals(lines){let min=0,max=0,conf=0,n=0;
  lines.forEach(l=>{const r=lineSum(l);min+=r.min;max+=r.max;if(r.min===r.max)conf+=r.min;n+=l.qty});
  return {min,max,conf,n,range:min!==max}}
const fmtR=r=>r.min===r.max?money(r.min):num(r.min)+'–'+num(r.max)+NB+t('cur');

/* ================= CART ================= */
const keyOf=l=>[l.pid,l.vid,l.color,l.size].join('|');
function mergeLine(l){const f=S.cart.find(c=>keyOf(c)===keyOf(l));if(f)f.qty=Math.min(20,f.qty+l.qty);else S.cart.push(l)}
/* all-or-nothing: if one line is invalid nothing is added */
function cartAdd(lines){const c=lines.map(cleanLine);if(!c.length||c.some(x=>!x))return false;c.forEach(mergeLine);save();return true}
function cartQty(key,d){const l=S.cart.find(c=>keyOf(c)===key);if(!l)return;l.qty=Math.max(1,Math.min(20,l.qty+d));save()}
function cartRemove(key){const i=S.cart.findIndex(c=>keyOf(c)===key);if(i<0)return null;const l=S.cart.splice(i,1)[0];save();return {l,i}}
function cartPatch(key,patch){const i=S.cart.findIndex(c=>keyOf(c)===key);if(i<0)return null;
  const n=cleanLine(Object.assign({},S.cart[i],patch));if(!n)return null;
  S.cart.splice(i,1);const f=S.cart.find(c=>keyOf(c)===keyOf(n));
  if(f)f.qty=Math.min(20,f.qty+n.qty);else S.cart.splice(i,0,n);save();return keyOf(n)}
const cartCount=()=>S.cart.reduce((a,c)=>a+c.qty,0);

/* ================= OUTFIT CONFIGURATION ================= */
function slotDefault(s){const p=by(s.pid),color=s.color||'';const mine=S.sizes[p.sz];
  return {pid:p.id,on:true,color,vid:'',size:mine&&sizesOf(p,color).includes(mine)?mine:''}}
function lcfg(id){if(!S.looks[id]){const L=lookBy(id);S.looks[id]={act:null,slots:{}};L.slots.forEach(s=>{S.looks[id].slots[s.k]=slotDefault(s)})}return S.looks[id]}
const lookLines=id=>{const c=lcfg(id);return lookBy(id).slots.filter(s=>c.slots[s.k].on).map(s=>{const v=c.slots[s.k];return {pid:v.pid,vid:'',color:v.color,size:v.size,qty:1}})};
/* hotspot position of a piece, or null when the piece is not in the photograph */
function hsPos(L,cfg,k){return L.hs&&L.hs[k]||null}
/* colour that the photograph really shows for a piece */
const shownColor=(L,cfg,s)=>s.color;

/* ================= CHECKOUT VALIDATION ================= */
function normPhone(v){const s=String(v||'').trim();
  if(!s)return {ok:false,code:'empty'};
  if(/[^\d\s()+\-]/.test(s)||s.lastIndexOf('+')>0)return {ok:false,code:'chars'};
  const d=s.replace(/\D/g,'');let loc;
  if(s[0]==='+'){if(!d.startsWith('998')||d.length!==12)return {ok:false,code:'len'};loc=d.slice(3)}
  else if(d.length===12&&d.startsWith('998'))loc=d.slice(3);
  else if(d.length===9)loc=d;
  else return {ok:false,code:'len'};
  return {ok:true,e164:'+998'+loc,show:'+998 '+loc.slice(0,2)+' '+loc.slice(2,5)+' '+loc.slice(5,7)+' '+loc.slice(7)}}
function validName(v){const s=String(v||'').trim();if(!s)return 'empty';
  return /^[\p{L}][\p{L}\s'’‘ʻʼ`.\-]*$/u.test(s)&&s.length<=60?'':'chars'}
function validate(d){const e={};
  const n=validName(d.name);if(n)e.name=n==='empty'?'eName':'eNameC';
  const p=normPhone(d.phone);if(!p.ok)e.phone=p.code==='empty'?'ePhone':p.code==='chars'?'ePhoneC':'ePhoneL';
  if(d.method==='delivery'&&String(d.address||'').trim().length<3)e.address='eAddr';
  return e}

/* ================= TELEGRAM MESSAGE PREPARATION =================
   Text is generated from structured ids at call time, in the current interface language. */
function lineText(l,i){const p=by(l.pid),r=priceOf(p,l.vid),a=[(i+1)+'. '+nm(p)];
  if(p.models)a.push(t('mModel')+': '+(l.vid?modelName(p,l.vid):t('mAskModel')));
  if(p.colors.length)a.push(t('color')+': '+(l.color?colName(l.color):t('mAskColor')));
  a.push(t('size')+': '+l.size);a.push(t('mQty')+': '+l.qty);
  a.push(t('mPrice')+': '+fmtR(r)+(r.min!==r.max?' ('+t('mToConfirm')+')':''));
  if(l.qty>1)a.push(t('mSum')+': '+fmtR(lineSum(l)));
  return a.join('\n')}
function orderText(o,withContact){const tt=totals(o.lines),a=[t('mHello'),'',t('mIntro'),''];
  o.lines.forEach((l,i)=>{a.push(lineText(l,i),'')});
  a.push(t('mTotal')+': '+fmtR(tt));
  if(tt.range)a.push(t('rangeNote'));
  a.push('',t('mMethod')+': '+t(o.method==='pickup'?'mPickup':'mDelivery'));
  if(withContact){a.push(t('name')+': '+o.name,t('phone')+': '+o.phoneShow);
    if(o.method==='delivery')a.push(t('addr')+': '+o.address)}
  else a.push(t('mContactLater'));
  if(o.comment)a.push(t('note')+': '+o.comment);
  a.push('',t('mPlease'));
  return a.join('\n')}
const tgLink=text=>'https://t.me/'+BIZ.tg+(text?'?text='+encodeURIComponent(text):'');
function askText(kind,p,sel){const size=sel&&sel.size, col=sel&&sel.color?colName(sel.color):'', mod=sel&&sel.vid?modelName(p,sel.vid):'';
  const what=nm(p)+(mod?' ('+mod+')':col?' ('+col.toLowerCase()+')':'');
  if(kind==='fit')return t('qFit',{p:what})+(size?' '+t('qFitSize',{s:size}):'');
  if(kind==='size'){const mine=S.sizes[p.sz];return t('qSize',{p:what})+(mine?' '+t('qSizeMine',{s:mine}):'')+' '+t('qSizeEnd')}
  return t('qAvail',{p:what})+(size?' '+t('qAvailSize',{s:size}):'')}
function productText(p,sel){const a=[nm(p),fmtR(priceOf(p,sel&&sel.vid))];
  if(sel&&sel.vid)a.push(t('mModel')+': '+modelName(p,sel.vid));
  if(sel&&sel.color)a.push(t('color')+': '+colName(sel.color));
  a.push(t('size')+': '+sizesOf(p,sel&&sel.color).join(', '),'BILCEE · '+BIZ.telShow+' · @'+BIZ.tg);
  return a.join('\n')}

/* ================= SEARCH ================= */
const normQ=s=>String(s||'').toLowerCase().replace(/[’‘ʻʼ'`]/g,'').replace(/ё/g,'е').replace(/x/g,'h').trim();
function matchQ(p,q){const hay=normQ([p.ru,p.uz,p.kw,T.ru['c_'+p.cat],T.uz['c_'+p.cat]].join(' '));
  return normQ(q).split(/\s+/).filter(Boolean).every(w=>hay.includes(w))}
function filtered(){const f=S.filters;
  let a=P.filter(p=>(!f.cat||p.cat===f.cat)&&(!f.size||(p.sizes.includes(f.size)&&(p.models?p.models.map(m=>m.id):(p.colors.length?p.colors:[''])).some(v=>stOf(p,v,f.size)!=='out')))&&(!f.color||p.colors.includes(f.color))&&(!f.q||matchQ(p,f.q)));
  const lo=p=>p.price;
  if(f.sort==='up')a.sort((x,y)=>lo(x)-lo(y)||x.o-y.o);
  else if(f.sort==='down')a.sort((x,y)=>(y.priceTo||y.price)-(x.priceTo||x.price)||x.o-y.o);
    else a.sort((x,y)=>x.o-y.o);
  return a}

/* ================= ICONS / SMALL TEMPLATES ================= */
const I={
 bag:'<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 heart:'<path d="M12 20s-7-4.4-7-9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.4C19 15.6 12 20 12 20z"/>',
 search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.3-4.3"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',arr:'<path d="M5 12h14M13 6l6 6-6 6"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 tg:'<path d="M20.5 4.5L3.5 11l5.5 2 2 6 3-4 4.5 3.5 2-14z"/><path d="M9 13l8-6"/>',
 tel:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
 pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
 ruler:'<path d="M3 16.5L16.5 3l4.5 4.5L7.5 21 3 16.5z"/><path d="M7 12.5l2 2M10 9.5l2 2M13 6.5l2 2"/>',
 share:'<path d="M12 15V4M8 7.5L12 4l4 3.5"/><path d="M5 12v7h14v-7"/>',
 copy:'<rect x="8" y="8" width="11" height="12"/><path d="M5 16V4h10"/>',
 grid:'<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
 look:'<path d="M12 8a2 2 0 1 0-2-2"/><path d="M12 8v2l8.5 6.5a1 1 0 0 1-.6 1.8H4.1a1 1 0 0 1-.6-1.8L12 10"/>',
 store:'<path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6"/><path d="M10 20v-6h4v6"/>',
 mount:'<path d="M2 19l6.5-11 3.5 5 2.5-3.5L22 19"/>',chev:'<path d="M8 10l4 4 4-4"/>',
 zoom:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.3-4.3M11 8.5v5M8.5 11h5"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${I[n]}</svg>`;
const src=(i,s)=>ASSET.mode==='inline'?((s==='t'&&ASSET.TH[i])||ASSET.IMG[i]):'assets/img/p'+i+'-'+(s==='t'?400:760)+'.webp';
const srcset=(i,s)=>ASSET.mode==='hosted'?` srcset="assets/img/p${i}-400.webp 400w, assets/img/p${i}-760.webp 760w, assets/img/p${i}-1200.webp 1200w" sizes="${s==='t'?'(min-width:1000px) 25vw, 50vw':'(min-width:1000px) 40vw, 100vw'}"`:'';
function pimg(i,s,alt,cls,eager){return `<img${cls?' class="'+cls+'"':''} src="${src(i,s)}"${srcset(i,s)} alt="${esc(alt||'')}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" width="600" height="800">`}
const tga=(text,cls,inner)=>`<a class="${cls}" href="${esc(tgLink(text))}" target="_blank" rel="noopener" data-a="tg">${inner}</a>`;
const cardImgs=p=>p.models?[p.models[0].img,p.models[1].img]:(()=>{const a=p.ph[p.colors[0]],b=p.ph[p.colors[1]];return [a[0],a[1]!=null?a[1]:(b?b[0]:null)]})();
const swLine=p=>p.models?`<p class="sw">${t('nModels',p.models.length)}</p>`:
 `<p class="sw" aria-label="${esc(t('colors')+': '+p.colors.map(colName).join(', '))}">${p.colors.map(c=>`<i style="background:${COL[c].hex}"></i>`).join('')}<span>${t('nColors',p.colors.length)}</span></p>`;
function wishBtn(p,cls){const on=S.saved.includes(p.id);return `<button class="${cls}${on?' on':''}" data-a="wish" data-id="${p.id}" aria-pressed="${on}" aria-label="${esc(t(on?'wishOff':'wishOn')+': '+nm(p))}">${ic('heart')}</button>`}
function card(p){const im=cardImgs(p),bd=badgeOf(p);
 return `<article class="card" data-cur="${x('open')}"><a class="ph" href="#/p/${p.id}" tabindex="-1" aria-hidden="true">${pimg(im[0],'t','')}${im[1]!=null?pimg(im[1],'t','','alt'):''}${bd?`<span class="bdg6 ${bd}">${t(bd==='out'?'badgeOut':'badgeLow')}</span>`:''}</a>${wishBtn(p,'wish')}
 <div class="ci"><h3><a href="#/p/${p.id}">${esc(nm(p))}</a></h3><p class="pr">${fmtR(priceOf(p))}</p>${swLine(p)}</div></article>`}
const hd=(h,sub,lvl)=>`<header class="sh"><h${lvl||2} class="S">${h}</h${lvl||2}>${sub?`<p>${sub}</p>`:''}</header>`;
/* ================= OUTFIT PHOTOGRAPH WITH HOTSPOTS ================= */
function slotInfo(L,cfg,s,i){const v=cfg.slots[s.k],p=by(v.pid),orig=by(s.pid),swapped=v.pid!==s.pid,sh=L.img!=null&&shownColor(L,cfg,s);
 return {s,v,p,i,orig,swapped,note:L.img==null?'':swapped?t('swapNote',{a:nm(orig)}):(sh&&v.color&&v.color!==sh?t('colNote',{c:colName(sh).toLowerCase()}):'')}}
function lookPhoto(L,cfg,full){
 if(!L.img&&L.img!==0)return `<div class="lph combo">${L.slots.map(s=>{const v=cfg.slots[s.k],p=by(v.pid);const im=p.ph&&p.ph[v.color]?p.ph[v.color][0]:cardImgs(p)[0];
   return `<a class="ph${v.on?'':' off'}" href="#/p/${p.id}" aria-label="${esc(nm(p))}">${pimg(im,'t','')}</a>`}).join('')}<p class="lph-n">${t('comboNote')}</p></div>`;
 const act=cfg.act;
 return `<div class="lph" data-look="${L.id}"><img src="${src(L.img,'m')}" alt=""${esc(t('lookAlt',{n:nm(L)}))}" width="900" height="1200" decoding="async">
 ${L.slots.map((s,i)=>{const o=slotInfo(L,cfg,s,i),xy=hsPos(L,cfg,s.k);if(!xy)return '';
  return `<button class="hs${o.v.on?'':' off'}${act===s.k?' act':''}" style="left:${xy[0]}%;top:${xy[1]}%" data-a="hs" data-l="${L.id}" data-k="${s.k}" aria-expanded="${act===s.k}" aria-label="${esc((i+1)+'. '+nm(o.p)+', '+fmtR(priceOf(o.p)))}"><span>${i+1}</span></button>`}).join('')}
 ${act&&hsPos(L,cfg,act)?hsPop(L,cfg,act,full):''}</div>`}
function hsPop(L,cfg,k,full){const s=L.slots.find(x=>x.k===k),i=L.slots.indexOf(s),o=slotInfo(L,cfg,s,i),xy=hsPos(L,cfg,k);
 const pos=(xy[0]>50?`right:${100-xy[0]}%`:`left:${xy[0]}%`)+';'+(xy[1]>60?`bottom:${100-xy[1]}%`:`top:${xy[1]}%`);
 return `<div class="hp ${xy[0]>50?'r':'l'} ${xy[1]>60?'u':'d'}" style="${pos}" role="group" aria-label="${esc(nm(o.p))}">
  <button class="hp-x" data-a="hs" data-l="${L.id}" data-k="${k}" aria-label="${t('close')}">${ic('x')}</button>
  <b>${esc(nm(o.p))}</b><span class="hp-p">${fmtR(priceOf(o.p))}</span>
  ${o.note?`<small>${o.note}</small>`:''}
  <small>${o.p.colors.length?t('color')+': '+(o.v.color?colName(o.v.color):t('pickShort')):''}${o.p.colors.length?' · ':''}${t('size')}: ${o.v.size||t('pickShort')}</small>
  <div class="hp-a">${full?`<button class="lnk" data-a="ltoggle" data-l="${L.id}" data-k="${k}">${t(o.v.on?'lRemove':'lReturn')}</button><button class="lnk" data-a="lfocus" data-k="${k}">${t('lChoose')}</button>`:`<a class="lnk" href="#/look/${L.id}">${t('lCustom')}</a>`}<a class="lnk" href="#/p/${o.p.id}">${t('details')}</a></div></div>`}

/* home page and footer live in scenes.js */
const addrFull=()=>BIZ.addr[S.lang]+' ('+t('st1b').toLowerCase()+': '+BIZ.mark[S.lang]+')';
function storeFacts(){const L=S.lang,ext=' target="_blank" rel="noopener"';
 return `<dl class="facts"><div><dt>${t('st1')}</dt><dd>${esc(BIZ.addr[L])}<br><small>${t('st1b')}: ${esc(BIZ.mark[L])}</small></dd></div><div><dt>${t('st2')}</dt><dd>${t('daily')}, ${BIZ.open}–${BIZ.close}</dd></div>
 <div><dt>${t('phone')}</dt><dd><a href="tel:${BIZ.tel}">${BIZ.telShow}</a><br><a href="tel:${BIZ.tel2}">${BIZ.tel2Show}</a></dd></div>
 <div><dt>Telegram</dt><dd><a href="https://t.me/${BIZ.tg}"${ext}>@${BIZ.tg}</a><br><small>${t('stCh')}: <a href="https://t.me/${BIZ.tgCh}"${ext}>t.me/${BIZ.tgCh}</a></small></dd></div>
 <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/${BIZ.ig}/"${ext}>@${BIZ.ig}</a></dd></div>
 <div><dt>${t('st6')}</dt><dd>${t('f1s')}</dd></div><div><dt>${t('st5')}</dt><dd>${t('st5v')}</dd></div>
 <div><dt>${t('coop')}</dt><dd><a href="tel:${BIZ.telOpt}">${BIZ.telOptShow}</a><br><a href="https://t.me/${BIZ.tgCoop}"${ext}>@${BIZ.tgCoop}</a></dd></div></dl>`}
function storeActs(){return `<div class="acts"><a class="btn gold" href="tel:${BIZ.tel}">${ic('tel')}${t('callB')}</a>${tga(t('qHello'),'btn line',ic('tg')+t('stB'))}
 <a class="btn line" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BIZ.mapQuery)}" target="_blank" rel="noopener">${ic('pin')}${t('mapB')}</a>
 <button class="btn line" data-a="copy" data-v="${esc(addrFull())}" data-ok="${t('copiedAddr')}">${ic('copy')}${t('copyAddr')}</button></div>`}

/* ================= CATALOGUE ================= */
function activeFilters(){const f=S.filters,a=[];
 if(f.cat)a.push(['cat',t('c_'+f.cat)]);if(f.size)a.push(['size',t('size')+' '+f.size]);
 if(f.color)a.push(['color',colName(f.color)]);if(f.q)a.push(['q','«'+f.q+'»']);return a}
function gridHTML(){const list=filtered(),act=activeFilters();
 return `<div class="actv">${act.map(([k,l])=>`<button class="chip x" data-a="frm" data-k="${k}" aria-label="${esc(t('rmFilter')+': '+l)}">${esc(l)}${ic('x')}</button>`).join('')}${act.length>1?`<button class="lnk" data-a="freset">${t('resetAll')}</button>`:''}</div>
 ${list.length?`<div class="grid">${list.map(card).join('')}</div>`:
 `<div class="empty"><h2 class="S">${t('noRes')}</h2><p>${t('noResP')}</p><div class="chips">${CATS.map(c=>`<button class="chip" data-a="fonly" data-c="${c}">${t('c_'+c)}</button>`).join('')}</div><button class="btn dark" data-a="freset">${t('resetAll')}</button></div>`}`}
function vCatalog(){const f=S.filters,n=filtered().length,nf=(f.size?1:0)+(f.color?1:0);
 const cols=[...new Set(P.flatMap(p=>p.colors))];
 return `<section class="page dark">${ptopo(13)}<div class="wrap">
  <header class="ph1"><h1 class="two">${two(x('sp2a'),x('sp2b'))}</h1><p id="fcount" aria-live="polite">${t('items',n)}</p></header>
  <div class="tools">
   <div class="chips" role="group" aria-label="${t('cats')}"><button class="chip${f.cat?'':' on'}" data-a="fcat" data-c="" aria-pressed="${!f.cat}">${t('allCats')}</button>${CATS.map(c=>`<button class="chip${f.cat===c?' on':''}" data-a="fcat" data-c="${c}" aria-pressed="${f.cat===c}">${t('c_'+c)}</button>`).join('')}</div>
   <div class="tools-r"><label class="srch">${ic('search')}<span class="vh">${t('search')}</span><input id="q" type="search" value="${esc(f.q)}" placeholder="${t('searchPh')}" autocomplete="off" enterkeyhint="search"></label>
    <button class="fbtn" data-a="ftoggle" aria-expanded="${f.open}" aria-controls="fpanel">${t('filters')}${nf?` (${nf})`:''} ${ic('chev')}</button>
    <label class="sort"><span class="vh">${t('sortL')}</span><select id="sort">${[['rec','s_new'],['up','s_up'],['down','s_down']].map(([v,k])=>`<option value="${v}"${f.sort===v?' selected':''}>${t(k)}</option>`).join('')}</select></label></div>
  </div>
  <div class="fpanel" id="fpanel"${f.open?'':' hidden'}>
   <fieldset><legend>${t('fClothes')}</legend><div class="szs">${CL.map(s=>`<button class="sz${f.size===s?' on':''}" data-a="fsize" data-s="${s}" aria-pressed="${f.size===s}">${s}</button>`).join('')}</div></fieldset>
   <fieldset><legend>${t('fTrousers')}</legend><div class="szs">${TR.map(s=>`<button class="sz${f.size===s?' on':''}" data-a="fsize" data-s="${s}" aria-pressed="${f.size===s}">${s}</button>`).join('')}</div></fieldset>
   <fieldset><legend>${t('fShoes')}</legend><div class="szs">${SH.map(s=>`<button class="sz${f.size===s?' on':''}" data-a="fsize" data-s="${s}" aria-pressed="${f.size===s}">${s}</button>`).join('')}</div></fieldset>
   <fieldset><legend>${t('color')}${f.color?': <b>'+colName(f.color)+'</b>':''}</legend><div class="sws">${cols.map(c=>`<button class="swb${f.color===c?' on':''}" data-a="fcolor" data-c="${c}" aria-pressed="${f.color===c}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}" style="--c:${COL[c].hex}"><span></span></button>`).join('')}</div></fieldset>
  </div>
  <div id="gridwrap">${gridHTML()}</div></div></section>${footer()}`}

/* ================= PRODUCT ================= */
function selOf(p){if(!S.sel[p.id]){const color=p.colors[0]||'',mine=S.sizes[p.sz];
  S.sel[p.id]={color,vid:'',size:mine&&sizesOf(p,color).includes(mine)?mine:'',err:''}}return S.sel[p.id]}
function galOf(p,sel){
 if(p.models)return {imgs:sel.vid?[p.models.find(m=>m.id===sel.vid).img]:p.models.map(m=>m.img),rep:false};
 const own=(p.ph&&p.ph[sel.color])||[];
 if(own.length)return {imgs:[...own,...(p.more||[])],rep:false};
 return {imgs:[...new Set(Object.values(p.ph||{}).flat().concat(p.more||[]))],rep:!!sel.color}}
function galleryHTML(p){const sel=selOf(p),g=galOf(p,sel),n=g.imgs.length,alt=nm(p)+(sel.color?', '+colName(sel.color).toLowerCase():'');
 return `<div class="gal-tr n${Math.min(n,3)}" id="galtr">${g.imgs.map((i,k)=>`<button class="gal-i ph" data-a="lb" data-k="${k}" aria-label="${esc(t('zoomA',{k:k+1,n}))}">${pimg(i,'m',alt+' — '+(k+1),'',k===0)}${p.lk&&p.lk[sel.color]&&p.lk[sel.color][0]===i?`<span class="gal-w">${ic('look')}${t('galWorn')}</span>`:''}${p.models&&!sel.vid?`<span class="gal-m">№ ${k+1}</span>`:''}</button>`).join('')}</div>
 ${n>1?`<p class="gal-c" aria-hidden="true"><span id="galc">1</span> / ${n}</p><div class="fiveThumb">${g.imgs.map((im,i)=>`<button data-a="thumb5" data-k="${i}" aria-label="${i+1} / ${n}">${pimg(im,"t","")}</button>`).join("")}</div>`:''}
 ${g.rep?`<p class="gal-n">${t('repNote',{c:colName(sel.color)})}</p>`:''}${wishBtn(p,'wish')}`}
function panelHTML(p){const sel=selOf(p),r=priceOf(p,sel.vid),sizes=sizesOf(p,sel.color),mine=S.sizes[p.sz];
 return `<a class="crumb" href="#/catalog" data-a="gocat" data-c="${p.cat}">${ic('back')}${t('c_'+p.cat)}</a>
 <h1 class="S">${esc(nm(p))}</h1>
 <p class="pp-price">${fmtR(r)}</p>${r.min!==r.max?`<p class="pp-rn">${t('rangeNote')}</p>`:''}
 ${p.models?`<fieldset class="fld" id="modelfld"><legend>${t('mModel')}: <b>${sel.vid?modelName(p,sel.vid):t('pickModel')}</b></legend>
  <div class="mods">${p.models.map((m,i)=>`<button class="mod${sel.vid===m.id?' on':''}" data-a="model" data-v="${m.id}" aria-pressed="${sel.vid===m.id}" aria-label="${esc('№ '+(i+1)+' — '+m[S.lang])}"><span class="ph">${pimg(m.img,'t','')}</span><i>${i+1}</i></button>`).join('')}</div></fieldset>`:
 `<fieldset class="fld"><legend>${t('color')}: <b>${colName(sel.color)}</b></legend>
  <div class="sws">${p.colors.map(c=>`<button class="swb${sel.color===c?' on':''}" data-a="color" data-c="${c}" aria-pressed="${sel.color===c}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}" style="--c:${COL[c].hex}"><span></span></button>`).join('')}</div></fieldset>`}
 <fieldset class="fld" id="sizefld"><legend>${t('size')}${sel.size?': <b>'+sel.size+'</b>':''}</legend>
  <div class="szs">${sizes.map(s=>szBtn(p,vOf(p,sel.color,sel.vid),s,{act:'size',on:sel.size===s})).join('')}</div>
  ${mine&&!sizes.includes(mine)?`<p class="hint warn">${t('mineNA',{s:mine})}</p>`:''}
  <p class="hint">${t('stLegend')} <button class="lnk" data-a="sizes" data-tab="guide" data-p="${p.id}">${ic('ruler')}${t('sizeGuide')}</button></p></fieldset>
 <p class="err" id="perr" role="alert"${sel.err?'':' hidden'}>${sel.err?t(sel.err):''}</p>
 <div class="pp-act"><button class="btn dark wide" data-a="add" data-id="${p.id}">${ic('bag')}${t('add')}</button>${wishBtn(p,'wishb')}</div>
 <div class="pp-links">${tga(askText('avail',p,sel),'lnk',ic('tg')+t('askAvail'))}${tga(askText('fit',p,sel),'lnk',ic('store')+t('askFit'))}<button class="lnk" data-a="share" data-id="${p.id}">${ic('share')}${t('share')}</button></div>
 <div class="acc">
  <details open><summary>${t('aDesc')}</summary><p>${esc(S.lang==='ru'?p.dr:uzq(p.du))}</p></details>
  <details><summary>${t('a3')}</summary><p>${p.mat?esc(nm(p.mat)):t('compAsk')+' '+tga(askText('avail',p,sel),'lnk',t('askTg'))}</p></details>
  <details><summary>${t('a1')}</summary><p>${t('a1p')}</p><p>${t('a4p')}</p></details>
  <details><summary>${t('a2')}</summary><p>${esc(addrFull())}. ${t('daily')}, ${BIZ.open}–${BIZ.close}. <a class="lnk" href="#/store">${t('store')}</a></p></details></div>`}
function buybarHTML(p){const sel=selOf(p);
 return `<div><b>${fmtR(priceOf(p,sel.vid))}</b><small>${sel.size?[sel.color?colName(sel.color):'',t('size')+' '+sel.size].filter(Boolean).join(' · '):t('pick')}</small></div><button class="btn gold" data-a="add" data-id="${p.id}">${t('addS')}</button>`}
function vProduct(id){const p=by(id);if(!p)return vNotFound();
 const inLooks=LOOKS.filter(l=>l.slots.some(s=>s.pid===p.id));
 return `<section class="page light pdp"><div class="wrap pdp-in">
  <div class="gal" id="pgal">${galleryHTML(p)}</div>
  <div class="pp" id="ppanel">${panelHTML(p)}</div></div>
  ${inLooks.length?`<div class="wrap rel">${hd(t('inLooks'))}<div class="lcards">${inLooks.map(l=>lookCard(l).replace('<a ', '<a data-a="fromproduct5" data-pid="'+id+'" data-l="'+l.id+'" ')).join('')}</div></div>`:''}
  <div id="rec6">${recHTML(p)}</div>
 </section><div class="buybar" id="buybar">${buybarHTML(p)}</div>${footer()}`}
function vNotFound(){return `<section class="page light"><div class="wrap empty"><h1 class="S">${t('nfH')}</h1><p>${t('nfP')}</p><a class="btn dark" href="#/catalog">${t('emptyB')}</a></div></section>`}

/* ================= LOOKS + OUTFIT BUILDER ================= */
const lineThumb=l=>{const p=by(l.pid);if(p.models){const m=p.models.find(x=>x.id===l.vid);return m?m.img:p.models[0].img}
 return p.ph&&p.ph[l.color]?p.ph[l.color][0]:cardImgs(p)[0]};
function lookCard(L){const cfg=lcfg(L.id),tt=totals(lookLines(L.id));
 return `<a class="lcard${L.combo?' combo':''}" href="#/look/${L.id}" data-cur="${x('open')}"><span class="ph">${L.img!=null?pimg(L.img,'m',''):L.slots.map(s=>pimg(lineThumb(cfg.slots[s.k]),'t','')).join('')}</span>
 <span class="lc-t"><b class="S">${esc(nm(L))}</b><small>${L.slots.filter(s=>cfg.slots[s.k].on).map(s=>esc(nm(by(cfg.slots[s.k].pid)))).join(' · ')}</small><span class="lc-p">${fmtR(tt)}</span><span class="lnk">${t('lCustom')} ${ic('arr')}</span></span></a>`}
function vLooks(){return `<section class="page dark">${ptopo(13)}<div class="wrap">
 <header class="ph1"><h1 class="two">${two(x('lkA'),x('lkB'))}</h1><p>${t('lkP')}</p></header><a class="duel5" href="#/compare/kuz?vs=qish"><span class="mini5">${pimg('zip-grey',"t","")}${pimg('puffer-black',"t","")}</span><span><small>${cmp5()}</small><b class="S">${tr5("Kuzgi yoki qishki obraz?","Осенний или зимний образ?")}</b></span>${ic("arr")}</a>
 <div class="lcards big">${LOOKS.filter(l=>!l.combo).map(lookCard).join('')}</div>
 ${hd(t('comboH'),t('comboP'))}<div class="lcards">${LOOKS.filter(l=>l.combo).map(lookCard).join('')}</div>
 <div class="cta-row"><div><h2 class="S">${t('styH')}</h2><p>${t('asStyP')}</p></div><a class="btn gold" href="#/stylist">${t('asStyB')}</a></div></div></section>${footer()}`}
function lookRow(L,cfg,s,i){const o=slotInfo(L,cfg,s,i),v=o.v,p=o.p,sizes=sizesOf(p,v.color),mine=S.sizes[p.sz];
 const others=[s.pid,...(s.alts||[])].filter(x=>x!==v.pid);
 return `<li class="lk-row${v.on?'':' off'}${cfg.act===s.k?' act':''}" id="row-${s.k}">
 <div class="lk-top"><span class="lk-n">${i+1}</span><a class="ph" href="#/p/${p.id}" aria-label="${esc(t('details')+': '+nm(p))}">${pimg(lineThumb(v),'t','')}</a>
  <div class="lk-nm"><b>${esc(nm(p))}</b><span>${fmtR(priceOf(p))}</span>${o.note?`<small>${o.note}</small>`:''}</div>
  <label class="tgl"><input type="checkbox" data-i="lon" data-l="${L.id}" data-k="${s.k}"${v.on?' checked':''}><span>${v.on?t('inLook'):tr5('Qaytarish','Вернуть')}</span></label></div>
 ${v.on?`<div class="lk-opt">
  ${p.colors.length?`<div class="lk-o"><span>${t('color')}: <b>${v.color?colName(v.color):t('pickShort')}</b></span><div class="sws sm">${p.colors.map(c=>`<button class="swb${v.color===c?' on':''}" data-a="lcolor" data-l="${L.id}" data-k="${s.k}" data-c="${c}" aria-pressed="${v.color===c}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}" style="--c:${COL[c].hex}"><span></span></button>`).join('')}</div></div>`:''}
  <div class="lk-o"><span>${t('size')}: <b>${v.size||t('pickShort')}</b></span><div class="szs sm">${sizes.map(z=>`${(st=>`<button class="sz${v.size===z?' on':''}${mine===z?' mine':''}${st==='out'?' out':st==='low'?' low':''}" data-a="lsize" data-l="${L.id}" data-k="${s.k}" data-s="${z}" aria-pressed="${v.size===z}"${st==='out'?` disabled aria-label="${esc(z+': '+t('stOut'))}"`:''}>${z}${st==='low'?`<small>${t('stLow')}</small>`:''}</button>`)(stOf(p,v.color,z))}`).join('')}</div></div>
  ${!v.size&&(v.conflict||mine&&!sizes.includes(mine))?`<p class="hint warn">${warn5()} · ${sizes.join(" / ")}</p>`:""}${cfg.err&&(!v.size||(p.colors.length&&!v.color))?`<p class="err" role="alert">${t(!v.size?'eSize':'eColor')}</p>`:''}
  ${others.length?`<div class="lk-o alt"><span>${t('replace')}</span><div class="chips">${others.map(id=>`<button class="chip" data-a="lrep" data-l="${L.id}" data-k="${s.k}" data-pid="${id}">${esc(nm(by(id)))} · ${fmtR(priceOf(by(id)))}</button>`).join('')}</div></div>`:''}
 </div>`:''}</li>`}
function lookSum(L,cfg){const lines=lookLines(L.id),tt=totals(lines),miss=L.slots.filter(s=>cfg.slots[s.k].on&&(!cfg.slots[s.k].size||(by(cfg.slots[s.k].pid).colors.length&&!cfg.slots[s.k].color)));
 return `<p class="lk-cnt">${t('lkCount',{a:lines.length,b:L.slots.length})}</p>
 <p class="lk-tot"><span>${t('total')}</span><b id="lktot">${fmtR(tt)}</b></p>${budgetBox5(L.id)}
 ${tt.range?`<p class="hint">${t('rangeNote')}</p>`:''}
 ${lines.length&&miss.length?`<p class="hint${cfg.err?' warn':''}">${t('lkMiss')}: ${miss.map(s=>esc(nm(by(cfg.slots[s.k].pid)))).join(', ')}</p>`:''}
 <button class="btn gold wide" data-a="ladd" data-l="${L.id}"${lines.length?'':' disabled'}>${ic('bag')}${t(lines.length?'lAdd':'lNone')}</button>
  ${lines.length?`<a class="btn line wide" href="#/fit/${L.id}">${fit5()} ↗</a>`:""}${lines.length?tga(t('qLook',{n:nmL7(L)})+'\n'+lines.map((l,i)=>(i+1)+'. '+fmt5(l)+' · '+fmtR(lineSum(l))).join('\n')+'\n'+t('total')+' · '+fmtR(tt),'lnk',ic('tg')+t('lAsk')):''}
 <button class="lnk" data-a="lreset" data-l="${L.id}">${t('lReset')}</button>`}
function vLook(id){const L=lookBy(id);if(!L)return vNotFound();const cfg=lcfg(id),tt=totals(lookLines(id));
 return `<section class="page dark">${ptopo(15)}<div class="wrap lk">
 <div class="lk-ph" id="lkph">${lookPhoto(L,cfg,true)}</div>
 <div class="lk-side"><a class="crumb" href="#/looks">${ic('back')}${t('looks')}</a>
  <h1 class="S">${esc(nm(L))}</h1><p class="lk-occ">${L.occ.map(o=>t('o_'+o)).join(' · ')}</p>${tools5(id)}
  <p class="lk-hint">${t(L.combo?'lkHintC':'lkHint')}</p><button class="jump5" data-a="budget5">${tr5("Budjetni belgilash","Указать бюджет")} ↓</button>
  <ol class="lk-list" id="lklist">${L.slots.map((s,i)=>lookRow(L,cfg,s,i)).join('')}</ol>
  <div class="lk-sum" id="lksum">${lookSum(L,cfg)}</div></div></div></section>
 <div class="buybar dk" id="lkbar"><div><b id="lkbart">${fmtR(tt)}</b><small id="lkbarn">${t('lkCount',{a:lookLines(id).length,b:L.slots.length})}</small></div><button class="btn gold" ${lookLines(id).length?"":"disabled"} data-a="ladd" data-l="${id}">${t('addS')}</button></div>${footer()}`}

/* ================= SHOPPING BAG ================= */
function variantText(l){const p=by(l.pid),a=[];
 if(p.models)a.push(l.vid?t('mModel')+' '+modelName(p,l.vid):t('mAskModel'));
 if(p.colors.length)a.push(l.color?colName(l.color):t('mAskColor'));
 a.push(t('size')+' '+l.size);return a.join(' · ')}
function lineEditor(l){const p=by(l.pid),k=keyOf(l);
 return `<div class="ln-e">${p.models?`<div class="mods sm">${p.models.map((m,i)=>`<button class="mod${l.vid===m.id?' on':''}" data-a="eset" data-f="vid" data-v="${m.id}" aria-pressed="${l.vid===m.id}" aria-label="${esc('№ '+(i+1)+' — '+m[S.lang])}"><span class="ph">${pimg(m.img,'t','')}</span><i>${i+1}</i></button>`).join('')}</div>`:''}
 ${p.colors.length?`<div class="sws sm">${p.colors.map(c=>`<button class="swb${l.color===c?' on':''}" data-a="eset" data-f="color" data-v="${c}" aria-pressed="${l.color===c}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}" style="--c:${COL[c].hex}"><span></span></button>`).join('')}</div>`:''}
 <div class="szs sm">${p.sizes.map(z=>{const ok=sizesOf(p,l.color).includes(z);return `<button class="sz${l.size===z?' on':''}" data-a="eset" data-f="size" data-v="${z}" aria-pressed="${l.size===z}"${ok?'':' disabled'}>${z}</button>`}).join('')}</div></div>`}
function lineHTML(l){const p=by(l.pid),k=keyOf(l),r=priceOf(p,l.vid),ed=S.editKey===k;
 return `<li class="ln" data-key="${esc(k)}"><a class="ph" href="#/p/${p.id}" tabindex="-1" aria-hidden="true">${pimg(lineThumb(l),'t','')}</a>
 <div class="ln-b"><a class="ln-n" href="#/p/${p.id}">${esc(nm(p))}</a><p class="ln-v">${variantText(l)}</p>
  <p class="ln-u">${fmtR(r)}${r.min!==r.max?' · '+t('mToConfirm'):''}</p>${lineOut(l)?`<p class="hint warn">${t('lnOut')}</p>`:''}
  <div class="ln-c"><div class="qty" role="group" aria-label="${t('mQty')}"><button data-a="qty" data-d="-1" aria-label="${t('less')}"${l.qty<=1?' disabled':''}>${ic('minus')}</button><span aria-live="polite">${l.qty}</span><button data-a="qty" data-d="1" aria-label="${t('more')}"${l.qty>=20?' disabled':''}>${ic('plus')}</button></div><b class="ln-s">${fmtR(lineSum(l))}</b></div>
  <div class="ln-a"><button class="lnk" data-a="edit" aria-expanded="${ed}">${t(ed?'done':'edit')}</button><button class="lnk" data-a="rm">${t('remove')}</button></div>
  ${ed?lineEditor(l):''}</div></li>`}
function totalsHTML(tt){return `<p class="tot"><span>${t(tt.range?'totalEst':'total')}</span><b>${fmtR(tt)}</b></p>
 ${tt.range?`<p class="tot sub"><span>${t('totalConf')}</span><b>${money(tt.conf)}</b></p><p class="hint">${t('rangeNote')}</p>`:''}`}
const cartAsk=()=>t('qCart')+'\n'+S.cart.map((l,i)=>(i+1)+'. '+nm(by(l.pid))+' — '+variantText(l)+(l.qty>1?' × '+l.qty:'')).join('\n');
function cartHTML(){const n=cartCount();
 return `<header class="dr-h"><h2 class="S" id="cart-h">${t('cart')}${n?` <small>${n}</small>`:''}</h2><button class="xbtn" data-a="ovclose" aria-label="${t('close')}">${ic('x')}</button></header>
 ${S.storage?'':`<p class="hint warn pad">${t('noStorage')}</p>`}
 ${!n?`<div class="dr-e">${ic('bag')}<p>${t('empty')}</p><a class="btn dark" href="#/catalog">${t('emptyB')}</a></div>`:
 `<ul class="dr-l">${S.cart.map(lineHTML).join('')}</ul>
 <footer class="dr-f">${totalsHTML(totals(S.cart))}<p class="hint">${t('drawerNote')}</p>
  <a class="btn gold wide" href="#/checkout">${t('checkout')}</a>
  <div class="dr-a"><button class="lnk" data-a="ovclose">${t('continue')}</button>${tga(cartAsk(),'lnk',t('askAvail'))}<button class="lnk" data-a="clear">${t('clear')}</button></div></footer>`}`}

/* ================= CHECKOUT ================= */
function sumHTML(){const tt=totals(S.cart);
 return `<h2 class="S">${t('yourOrder')}</h2><ul class="sm-l">${S.cart.map(l=>{const p=by(l.pid);return `<li><span class="ph">${pimg(lineThumb(l),'t','')}</span><div><b>${esc(nm(p))}</b><small>${variantText(l)}</small><small>${l.qty} × ${fmtR(priceOf(p,l.vid))}</small></div><b>${fmtR(lineSum(l))}</b></li>`}).join('')}</ul>
 ${totalsHTML(tt)}<p class="hint">${t(S.draft.method==='pickup'?'sumPickup':'sumDelivery')}</p><p class="hint">${t('sumConfirm')}</p>
 <button class="lnk" data-a="cart">${t('editCart')}</button>`}
function fieldErr(k){const e=S.draft.err[k];return `<p class="ferr" id="e-${k}" role="alert"${e?'':' hidden'}>${e?t(e):''}</p>`}
function methodBlock(){const d=S.draft;
 return d.method==='delivery'?`<div class="f${d.err.address?' bad':''}"><label for="f-address">${t('addr')}</label><textarea id="f-address" name="address" rows="2" autocomplete="street-address" aria-describedby="e-address"${d.err.address?' aria-invalid="true"':''}>${esc(d.address)}</textarea>${fieldErr('address')}<p class="hint">${t('f1')}. ${t('delivAsk')}</p></div>`:
 `<div class="pick"><b>${esc(BIZ.addr[S.lang])}</b><span>${t('st1b')}: ${esc(BIZ.mark[S.lang])}</span><span>${t('daily')}, ${BIZ.open}–${BIZ.close}</span></div>`}
function vCheckout(){const d=S.draft;
 if(!S.cart.length)return `<section class="page light"><div class="wrap empty"><h1 class="S">${t('coT')}</h1><p>${t('empty')}</p><a class="btn dark" href="#/catalog">${t('emptyB')}</a></div></section>`;
 const inp=(k,type,ac,extra)=>`<div class="f${d.err[k]?' bad':''}"><label for="f-${k}">${t(k==='name'?'name':'phone')}</label><input id="f-${k}" name="${k}" type="${type}" autocomplete="${ac}" value="${esc(d[k])}" aria-describedby="e-${k}"${d.err[k]?' aria-invalid="true"':''} ${extra||''}>${fieldErr(k)}</div>`;
 return `<section class="page light"><div class="wrap co">
 <form class="co-f" id="cof" novalidate><a class="crumb" href="#/catalog">${ic('back')}${t('catalog')}</a><h1 class="S">${t('coT')}</h1><p class="lead">${t('coLead')}</p>
  ${inp('name','text','name')}${inp('phone','tel','tel','inputmode="tel" placeholder="+998 90 123 45 67"')}
  <fieldset class="fld"><legend>${t('how')}</legend><div class="radios">${['delivery','pickup'].map(m=>`<label class="radio"><input type="radio" name="method" value="${m}"${d.method===m?' checked':''}><span><b>${t(m==='delivery'?'mDelivery':'mPickup')}</b><small>${t(m==='delivery'?'how1':'how2')}</small></span></label>`).join('')}</div></fieldset>
  <div id="co-m">${methodBlock()}</div>
  <div class="f"><label for="f-comment">${t('note')} <small>${t('optional')}</small></label><textarea id="f-comment" name="comment" rows="2">${esc(d.comment)}</textarea></div>
  <button class="btn gold wide" type="submit">${t('coNext')}</button><p class="hint">${t('coPrivacy')}</p></form>
 <aside class="co-s" id="cosum">${sumHTML()}</aside></div></section>`}
const curOrder=()=>Object.assign({},S.order,{lines:S.cart});
function orderBody(){const o=curOrder(),text=orderText(o,S.share),long=tgLink(text).length>TG_MAX_URL;
 return `<label class="tgl"><input type="checkbox" data-i="share"${S.share?' checked':''}><span>${t('odShare')}</span></label>
 ${window.BILCEE_BOT?`<button class="btn gold" data-a="bot6" ${botBusy||(botSent&&botSent.key===okey6())?'disabled':''}>${botSent&&botSent.key===okey6()?(S.lang==='ru'?'Отправлено':'Yuborildi')+' · '+esc(botSent.ref):(S.lang==='ru'?'Отправить заказ в магазин':'Buyurtmani do‘konga yuborish')}</button>`:''}
 ${botSent&&botSent.key===okey6()?trackHTML6():''}
 <pre class="msg" id="odmsg" tabindex="0" aria-label="${t('odMsgA')}">${esc(text)}</pre>
 ${long?`<p class="hint warn">${t('odLong')}</p>`:''}
 <div class="acts"><a class="btn gold" id="odtg" href="${esc(tgLink(long?'':text))}" target="_blank" rel="noopener" data-a="tgorder">${ic('tg')}${t('tgGo')}</a><button class="btn dark" data-a="copyorder">${ic('copy')}${t('tgCopy')}</button></div>
 <p class="hint">${t('odFallback',{u:'@'+BIZ.tg,p:BIZ.telShow})}</p>
 ${S.tgOpened?`<div class="notice" role="status"><b>${t('odOpened')}</b><p>${t('odOpenedP')}</p><button class="btn dark" data-a="sent">${t('odSent')}</button></div>`:''}`}
function vOrder(){
 if(S.doneMsg)return `<section class="page light"><div class="wrap empty"><h1 class="S">${t('odDoneH')}</h1><p>${t('odDoneP')}</p><a class="btn dark" href="#/catalog">${t('again')}</a></div></section>`;
 if(!S.order||!S.cart.length)return vCheckout();
 return `<section class="page light"><div class="wrap co"><div class="co-f"><a class="crumb" href="#/checkout">${ic('back')}${t('odBack')}</a>
 <h1 class="S">${t('odH')}</h1><p class="lead">${t('odP')}</p><div id="odbody">${orderBody()}</div></div>
 <aside class="co-s" id="cosum">${sumHTML()}</aside></div></section>`}

/* ================= MANAGER DEMONSTRATION (simulated, synthetic customer) ================= */
const MGR_SAMPLE=[{pid:'puxovik',vid:'',color:'black',size:'XL',qty:1},{pid:'sviter',vid:'',color:'navy',size:'L',qty:1},{pid:'loafer',vid:'',color:'navy',size:'42',qty:2}];
function vManager(){const lines=S.cart.length?S.cart:MGR_SAMPLE,st=S.mgr.status;
 const o={lines,method:'delivery',name:t('mgrName'),phoneShow:'+998 90 000 00 00',address:t('mgrAddr'),comment:t('mgrComment')};
 const acts=[['accept','tgAcc'],['clarify','mgrClar'],['out','tgNo'],['ready','mgrReady'],['done','mgrDone']];
 return `<section class="page cream"><div class="wrap mg">
 <div class="mg-tx"><p class="tag">${t('mgrTag')}</p><h1 class="S">${t('mgrH')}</h1><p class="lead">${t('mgrP')}</p>
  <ul class="ticks">${[1,2,3,4,5].map(i=>`<li>${ic('check')}${t('mgrB'+i)}</li>`).join('')}</ul>
  <p class="hint">${t('mgrHyp')}</p><p><a class="btn dark" href="owner.html" target="_blank" rel="noopener">${tr5('Admin sahifasini ochish','Открыть страницу администратора')}</a></p>
  <h2 class="S">${t('mgrNextH')}</h2><ol class="steps">${[1,2,3,4].map(i=>`<li>${t('mgrN'+i)}</li>`).join('')}</ol></div>
 <div class="phone" aria-label="${t('tgH')}"><div class="phone-h"><span class="ava">B</span><div><b>BILCEE · ${t('mgrBot')}</b><small>${t('mgrSim')}</small></div></div>
  <div class="phone-b"><div class="bub"><b>${t('tgNew')} № 1042 <small>(${t('mgrExample')})</small></b><pre>${esc(orderText(o,true).split('\n').slice(4,-2).join('\n'))}</pre>
   <div class="kb">${acts.map(([k,l])=>`<button data-a="mgr" data-s="${k}" aria-pressed="${st===k}">${t(l)}</button>`).join('')}</div></div>
   ${st!=='new'?`<div class="bub sys" role="status"><b>${t('mgrSt_'+st)}</b><small>${t('mgrCust_'+st)}</small></div>`:''}</div></div></div></section>${footer()}`}

/* ================= STORE ================= */
function fitLink(){const p=by(S.fitP||'puxovik'),size=sizesOf(p,'').includes(S.fitS)?S.fitS:'';return tgLink(askText('fit',p,{size}))}
function vStore(){const p=by(S.fitP||'puxovik');
 return `<section class="page dark">${ptopo(19)}<div class="wrap st">
 <div class="st-ph"><div class="ph sq">${pimg('store-night','m',t('storeAlt'))}</div><div class="ph sm2 sq">${pimg('logo-splash','m','')}</div></div>
 <div class="st-tx"><h1 class="S">${t('stT')}</h1><p class="lead">${t('stL')}</p>${storeFacts()}${storeActs()}
  <div class="fit"><h2 class="S">${t('fitH')}</h2><p>${t('fitP')}</p>
   <div class="fit-r"><label><span>${t('fitWhat')}</span><select id="fitp">${P.map(x=>`<option value="${x.id}"${x.id===p.id?' selected':''}>${esc(nm(x))}</option>`).join('')}</select></label>
   <label><span>${t('size')}</span><select id="fits"><option value="">${t('fitAny')}</option>${p.sizes.map(z=>`<option${S.fitS===z?' selected':''}>${z}</option>`).join('')}</select></label></div>
   <a class="btn gold" id="fitgo" href="${esc(fitLink())}" target="_blank" rel="noopener" data-a="tg">${ic('tg')}${t('fitB')}</a><p class="hint">${t('fitN')}</p></div></div></div></section>${footer()}`}

/* ================= SAVED / RECENT ================= */
function mySizesLine(){const a=[['outer','zOuter'],['knit','zKnit'],['trousers','zTrousers'],['shoes','zShoes']].filter(([k])=>S.sizes[k]).map(([k,l])=>t(l)+' '+S.sizes[k]);return a.length?a.join(' · '):t('zNone')}
function vSaved(){const sv=S.saved.map(by).filter(Boolean),rc=S.recent.map(by).filter(Boolean);
 return `<section class="page light"><div class="wrap">
 <header class="ph1"><h1 class="S">${t('saved')}</h1><p>${sv.length?t('items',sv.length):''}</p></header>
 ${sv.length?`<div class="grid">${sv.map(card).join('')}</div>`:`<div class="empty left"><p>${t('savedEmpty')}</p><a class="btn dark" href="#/catalog">${t('emptyB')}</a></div>`}
 <div class="mysz"><div><h2 class="S">${t('mySizes')}</h2><p>${mySizesLine()}</p></div><button class="btn dark" data-a="sizes" data-tab="mine">${t('edit')}</button></div>
 ${rc.length?`${hd(t('recent'))}<div class="grid">${rc.slice(0,4).map(card).join('')}</div><p class="more"><button class="lnk" data-a="histclear">${t('recentClear')}</button></p>`:''}</div></section>${footer()}`}

/* ================= STYLIST (transparent rules, no AI) ================= */
const STY=[['occ',['uni','work','everyday','meeting'],'o_'],['style',['smart','minimal','relaxed'],'y_'],['tone',['navy','black','grey','any'],'n_'],['budget',null,'']];
const budgets=()=>[...new Set(LOOKS.map(l=>Math.ceil(totals(l.slots.map(s=>({pid:s.pid,vid:'',qty:1}))).min/500000)*500000))].sort((a,b)=>a-b);
function styResults(){const a=S.sty.a,lim=a.budget==='any'?Infinity:Number(a.budget);
 return LOOKS.map(L=>{const cfg=lcfg(L.id),tt=totals(lookLines(L.id)),why=[];let sc=0;
  if(L.occ.includes(a.occ)){sc+=3;why.push(t('o_'+a.occ))}
  if(L.style.includes(a.style)){sc+=2;why.push(t('y_'+a.style))}
  if(a.tone!=='any'&&L.tone.includes(a.tone)){sc+=1;why.push(t('n_'+a.tone))}
  return {L,tt,sc,why,over:tt.min>lim?tt.min-lim:0}}).filter(r=>r.sc>0).sort((x,y)=>(x.over?1:0)-(y.over?1:0)||y.sc-x.sc).slice(0,3)}
function vStylist(){const st=S.sty,step=st.step;
 let body;
 if(step<4){const [k,opts,pre]=STY[step];const o=k==='budget'?budgets().map(b=>[String(b),t('upTo',{n:money(b)})]).concat([['any',t('noLimit')]]):opts.map(v=>[v,t(pre+v)]);
  body=`<p class="sty-s">${t('styStep',{a:step+1,b:4})}</p><h2 class="S" id="styq" tabindex="-1">${t('styQ'+step)}</h2>
  <div class="opts">${o.map(([v,l])=>`<button class="opt${st.a[k]===v?' on':''}" data-a="sty" data-k="${k}" data-v="${v}" aria-pressed="${st.a[k]===v}">${l}</button>`).join('')}</div>
  ${step?`<button class="lnk" data-a="styback">${ic('back')}${t('back')}</button>`:''}`}
 else{const res=styResults();
  body=`<h2 class="S" id="styq" tabindex="-1">${t(res.length?'styRes':'styNone')}</h2><p class="hint">${t('styRule')}</p>
  ${res.length?`<div class="sres">${res.map(r=>{const L=r.L,cfg=lcfg(L.id),bad=L.slots.filter(s=>{const p=by(cfg.slots[s.k].pid),m=S.sizes[p.sz];return m&&!p.sizes.includes(m)});
   const any=L.slots.some(s=>S.sizes[by(cfg.slots[s.k].pid).sz]);
   return `<article class="sr"><a class="ph${L.combo?' combo':''}" href="#/look/${L.id}" tabindex="-1" aria-hidden="true">${L.img!=null?pimg(L.img,'m',''):L.slots.map(s=>pimg(lineThumb(cfg.slots[s.k]),'t','')).join('')}</a>
   <div><h3 class="S">${esc(nm(L))}</h3><p class="why">${t('styWhy')}: ${r.why.join(', ').toLowerCase()}</p>
   <ul class="sr-l">${L.slots.map(s=>{const p=by(cfg.slots[s.k].pid);return `<li><span>${esc(nm(p))}</span><b>${fmtR(priceOf(p))}</b></li>`}).join('')}</ul>
   <p class="tot"><span>${t('total')}</span><b>${fmtR(r.tt)}</b></p>
   ${r.over?`<p class="hint warn">${t('styOver',{n:money(r.over)})}</p>`:''}
   <p class="hint">${!any?t('stySzNone'):bad.length?t('stySzBad')+': '+bad.map(s=>esc(nm(by(cfg.slots[s.k].pid)))).join(', '):t('stySzOk')}</p>
   <div class="acts"><a class="btn dark" href="#/look/${L.id}">${t('lCustom')}</a>${tga(t('qLook',{n:nmL7(L)}),'btn line dk',ic('tg')+t('lAsk'))}</div></div></article>`}).join('')}</div>`:
  `<p>${t('styNoneP')}</p><a class="btn dark" href="#/looks">${t('allLooks')}</a>`}
  <p class="more"><button class="lnk" data-a="styreset">${t('styAgain')}</button> · <button class="lnk" data-a="sizes" data-tab="mine">${t('mySizes')}</button></p>`}
 return `<section class="page cream"><div class="wrap sty"><header class="ph1"><h1 class="S">${t('styH')}</h1><p>${t('styLead')}</p></header><div class="sty-b" id="styb">${body}</div></div></section>${footer()}`}

/* ================= SIZE DIALOG ================= */
function sizeDlgHTML(tab,pid){const p=pid&&by(pid);
 const row=(k,l,arr)=>`<fieldset class="fld"><legend>${t(l)}${S.sizes[k]?': <b>'+S.sizes[k]+'</b>':''}</legend><div class="szs sm">${arr.map(z=>`<button class="sz${S.sizes[k]===z?' on':''}" data-a="szset" data-k="${k}" data-s="${z}" aria-pressed="${S.sizes[k]===z}">${z}</button>`).join('')}</div></fieldset>`;
 return `<header class="dr-h"><h2 class="S" id="size-h">${t(tab==='mine'?'mySizes':'sizeGuide')}</h2><button class="xbtn" data-a="ovclose" aria-label="${t('close')}">${ic('x')}</button></header>
 <div class="tabs" role="tablist">${[['mine','mySizes'],['guide','sizeGuide']].map(([k,l])=>`<button role="tab" aria-selected="${tab===k}" data-a="sztab" data-tab="${k}"${pid?` data-p="${pid}"`:''}>${t(l)}</button>`).join('')}</div>
 <div class="dlg-b">${tab==='mine'?`<p>${t('zLead')}</p>${row('outer','zOuter',CL)}${row('knit','zKnit',CL)}${row('trousers','zTrousers',TR)}${row('shoes','zShoes',SH)}
  <p class="hint">${t('zLocal')}</p><div class="acts"><button class="btn dark" data-a="ovclose">${t('done')}</button><button class="lnk" data-a="szclear">${t('zClear')}</button></div>`:
 `<p>${t('gLead')}</p><ol class="steps">${[1,2,3,4].map(i=>`<li>${t('g'+i)}</li>`).join('')}</ol>
  <fieldset class="fld"><legend>${t('gFit')}</legend><div class="chips">${[['','gFit0'],['close','gFit1'],['relaxed','gFit2']].map(([v,l])=>`<button class="chip${(S.fit||'')===v?' on':''}" data-a="szfit" data-v="${v}"${pid?` data-p="${pid}"`:''} aria-pressed="${(S.fit||'')===v}">${t(l)}</button>`).join('')}</div></fieldset>
  <p class="hint">${t('gNoChart')}</p>
  ${tga((p?askText('size',p,selOf(p)):t('qSizeGen')+(mySizesLine()!==t('zNone')?' '+mySizesLine()+'.':''))+(S.fit?' '+t(S.fit==='close'?'qFitClose':'qFitRelaxed'):''),'btn gold',ic('tg')+t('gAsk'))}`}</div>`}

/* ================= V3 SCENES: home page, footer, language gate, motion (GSAP + ScrollTrigger + Lenis) ================= */
const X={
ru:{k1:'Мужская одежда',k2:'из Турции и Китая',open:'Открыть',
 stmt:[['Отличное',0],['качество',1],['и',0],['низкие',0],['цены.',1],['Фуркат',0],['211,',0],['у рынка',0],['Конечка.',1]],
 n1:['Турция','и Китай.','Качество видно вблизи.'],n2:['Оплата','как удобно.','Наличные, карта, Click, перевод.'],
 sp1a:'Готовые',sp1b:'образы',sp1d:'Куртка или пуховик, свитер, джинсы и обувь. Размер и цвет у каждой вещи свой, лишнее можно убрать.',
 sp2a:'Весь',sp2b:'каталог',sp2d:'Пуховики, трикотаж, джинсы и обувь: поиск и фильтр по размеру и цвету.',
 colA:'Коллекция',colB:'осень–зима',colD:'Верхняя одежда, трикотаж, джинсы и обувь.',colAll:'Каталог с фильтрами',
 sf:{puxovik:'Плащёвка, капюшон и металлическая молния.',lining:'Узорная подкладка и металлическая молния.',loafer:'Экокожа снаружи, мех внутри.',zip:'Трикотаж, высокий воротник, молния.',chelsi:'Тёмно-синяя замша.',sviter:'Тёмно-синий свитер на каждый день.',jinsi:'Тёмный индиго, selvedge.'},
 whyH:'Почему BILCEE',why:['Качество из Турции и Китая','Доставка есть','Наличные, карта, Click, перевод','Каждый день 09:00–24:00'],
 lkA:'Готовые',lkB:'образы',ftA:'Заходите',ftB:'примерить',hf:'Турция и Китай<br>Доставка по Андижану',sigA:'Соберите',sigB:'свой образ',from:'от '},
uz:{k1:'Erkaklar kiyimi',k2:'Turkiya va Xitoydan',open:'Ochish',
 stmt:[["A'lo",0],['sifat',1],['va',0],['arzon',0],['narxlar.',1],['Furqat',0],['211,',0],['Konechka',1],['yonida.',0]],
 n1:['Turkiya','va Xitoy.',"Sifati yaqindan ko'rinadi."],n2:["To'lov",'qulay usulda.',"Naqd, karta, Click, o'tkazma."],
 sp1a:'Tayyor',sp1b:'obrazlar',sp1d:"Kurtka yoki puxovik, sviter, jinsi va poyabzal. Har bir kiyimning o'lchami va rangi alohida, keraksizini olib tashlash mumkin.",
 sp2a:"To'liq",sp2b:'katalog',sp2d:"Puxovik, trikotaj, jinsi va poyabzal: qidiruv hamda o'lcham va rang bo'yicha filtr.",
 colA:'Kolleksiya',colB:'kuz–qish',colD:'Ustki kiyim, trikotaj, jinsi va poyabzal.',colAll:'Filtrli katalog',
 sf:{puxovik:'Plashovka, kapyushon va metall zamok.',lining:'Naqshli astar va metall zamok.',loafer:"Tashqi tomoni eko-charm, ichi mo'ynali.",zip:'Trikotaj, baland yoqa, zamok.',chelsi:"To'q ko'k zamsh.",sviter:"Har kunga to'q ko'k sviter.",jinsi:"To'q indigo, selvedge."},
 whyH:'Nega BILCEE',why:['Turkiya va Xitoy sifati','Yetkazib berish bor',"Naqd, karta, Click, o'tkazma",'Har kuni 09:00–24:00'],
 lkA:'Tayyor',lkB:'obrazlar',ftA:'Keling,',ftB:"kiyib ko'ring",hf:"Turkiya va Xitoy<br>Andijon bo'ylab yetkazamiz",sigA:"O'z obrazingizni",sigB:'yarating',from:''}
};
(function q(o){for(const k in o){if(typeof o[k]==='string')o[k]=uzq(o[k]);else if(o[k]&&typeof o[k]==='object')q(o[k])}})(X.uz);
const x=k=>X[S.lang||'ru'][k];
function topo(seed){let s=seed,r=()=>(s=(s*9301+49297)%233280)/233280,out='';
 for(let c=0;c<3;c++){const x0=-120+r()*900,y0=80+r()*760,w=260+r()*320,h=160+r()*260,dir=r()<.5?1:-1;
  for(let k=0;k<6;k++){const o=k*26,xs=x0+(dir>0?o:-o),y=y0+o,xe=xs+dir*(w-o*1.3);
   out+=`<path d="M${xs.toFixed(0)} ${y.toFixed(0)} L${(xs+dir*w*.55).toFixed(0)} ${y.toFixed(0)} Q${xe.toFixed(0)} ${y.toFixed(0)} ${xe.toFixed(0)} ${(y+h-o*.6).toFixed(0)}"/>`}}
 return `<svg class="topo" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${out}</svg>`}
const two=(a,b)=>`<span class="G">${a}</span><span class="S gd">${b}</span>`;
const ptopo=seed=>`<div class="ptopo">${topo(seed)}</div>`;
const shortPrice=p=>p.priceTo?(x('from')+num(p.price)+(S.lang==='uz'?'+':'')):num(p.price);
function scell(p){const im=cardImgs(p);
 return `<a class="cell" href="#/p/${p.id}" data-cur="${x('open')}"><div class="cim"><img loading="lazy" decoding="async" src="${src(im[0],'t')}" alt="${esc(nm(p))}">${im[1]!=null?`<img class="b" loading="lazy" decoding="async" src="${src(im[1],'t')}" alt="">`:''}</div><div class="cl"><span class="cn">${esc(nm(p))}</span><span class="cpz num">${shortPrice(p)}</span></div></a>`}
function footer(){return `<footer class="vft v3"><div class="vft-in">${topo(21)}<img src="${ASSET.FULL}" alt="BILCEE" width="250" height="187" loading="lazy"><h2><span class="G">${x('ftA')}</span><span class="S gd">${x('ftB')}</span></h2>
 <div class="fa">${tga(t('qHello'),'btn gold',t('stB')+ic('arr'))}</div>
 <div class="fgr"><div><span class="cap">${t('store')}</span>${esc(BIZ.addr[S.lang])}<br>${t('st1b')}: ${esc(BIZ.mark[S.lang])}<br>${t('daily')}, ${BIZ.open}–${BIZ.close}</div><div><span class="cap">${t('ftOrder')}</span>@${BIZ.tg}<br><a href="tel:${BIZ.tel}">${BIZ.telShow}</a><br><a href="tel:${BIZ.tel2}">${BIZ.tel2Show}</a></div><div><span class="cap">${t('st6')}</span>${t('f1s')}<br>${t('st5v')}</div></div>
 <div class="flinks"><a href="#/stylist">${t('stylist')}</a><button data-a="sizes" data-tab="mine">${t('mySizes')}</button><a href="#/manager">${t('mgrLink')}</a></div>
 <div class="vfine">${t('coop')}: <a href="https://t.me/${BIZ.tgCoop}" target="_blank" rel="noopener">@${BIZ.tgCoop}</a> · <a href="tel:${BIZ.telOpt}">${BIZ.telOptShow}</a><br>Telegram: <a href="https://t.me/${BIZ.tgCh}" target="_blank" rel="noopener">t.me/${BIZ.tgCh}</a> · Instagram: <a href="https://www.instagram.com/${BIZ.ig}/" target="_blank" rel="noopener">@${BIZ.ig}</a><br>${t('fine')}</div></div></footer>`}

/* ================= HOME ================= */
const HOME_LOOK='kuz';
/* scattered product photos on the home page: [product, photo, caption key] */
const SCAT=[['puxovik','puffer-navy','puxovik'],['loafer','slip-pair','loafer'],['zip','zip-grey','zip'],['chelsi','boot-navy','chelsi'],['puxovik','puffer-d1','lining'],['sviter','sweater-navy','sviter'],['jinsi','jeans','jinsi']];
function vHome(){const L=lookBy(HOME_LOOK),cfg=lcfg(HOME_LOOK),tt=totals(lookLines(HOME_LOOK));
 const letters='BILCEE'.split('').map(c=>`<span>${c}</span>`).join('');
 const scHtml=SCAT.map(([id,im,cap],i)=>{const p=by(id);return `<div class="scr ${i%2?'r':''}"><a class="sca s${i+1}" href="#/p/${p.id}" data-sp="${[.5,1.1,.3,.8,1.3,.6,1][i]}" data-cur="${x('open')}"><div class="cp"><span>${esc(nm(p))}</span><span class="num">${num(p.price)}</span></div><div class="im"><img loading="lazy" decoding="async" src="${src(im,'m')}" alt="${esc(nm(p))}"></div></a>
  <div class="sct t${i+1} ${[1,2,6].includes(i)?'ra':''}"><p class="stb">${x('sf')[cap]}</p><p class="sts">${p.sizes[0]}–${p.sizes[p.sizes.length-1]} · ${t('nColors',p.colors.length)}</p></div></div>`});
 const mt='<svg viewBox="0 0 60 28"><path d="M2 3 L18 3 Q27 3 27 26 M6 9 L18 9 Q24 9 24 26 M10 15 L18 15 Q21 15 21 26 M58 3 L42 3 Q33 3 33 26 M54 9 L42 9 Q36 9 36 26 M50 15 L42 15 Q39 15 39 26"/></svg>';
 const note=(k,c)=>{const [a,b,d]=x(k);return `<div class="snote ${c}"><span class="l1 G">${a}</span><span class="l2 S">${b}</span><span class="l3">${mt}${d}</span></div>`};
 return `<div class="v3"><section class="vhero" id="hero">${topo(3)}<h1 class="vh">BILCEE. ${t('season')}</h1>
  <div class="h-word S hw" aria-hidden="true">${letters}</div>
  <div class="h-win" id="hwin"><img class="duo" src="${ASSET.HERO}" alt=""><img class="col" src="${ASSET.HERO}" alt="${esc(t('heroAlt'))}" fetchpriority="high"><div class="ring"></div></div>
  <div class="h-word S hw o" aria-hidden="true">${letters}</div>
  <div class="h-foot"><div class="htg">${t('season')}</div><div class="h-cta"><a class="btn gold" href="#/catalog">${t('heroB1')}</a><a class="btn line" href="#/looks">${t('heroB2')}</a></div><div class="fx">${x('hf')}</div></div></section>
 <section class="kin" id="kin" aria-hidden="true">${topo(11)}<div class="krow k1 S gd">${(x('k1')+' · ').repeat(4)}</div><div class="krow k2 G">${(x('k2')+' · ').repeat(4)}</div>
  <div class="ktile"><img class="duo" loading="lazy" src="${src('puffer-d2','m')}" alt=""></div>
  <svg class="kmt" viewBox="0 0 600 280"><path id="kpath" d="M20 30 L180 30 Q270 30 270 260 M60 90 L180 90 Q240 90 240 260 M100 150 L180 150 Q210 150 210 260"/><path id="kpath2" d="M580 30 L420 30 Q330 30 330 260 M540 90 L420 90 Q360 90 360 260 M500 150 L420 150 Q390 150 390 260"/></svg></section>
 <section class="stmt" id="stmt">${topo(17)}<p>${x('stmt').map(([w,s])=>`<span class="w ${s?'S gd':'G'}">${w}</span>`).join(' ')}</p></section>
 <section class="scat" id="scat">${scHtml[0]}${scHtml[1]}${note('n1','')}${scHtml[2]}${scHtml[3]}${scHtml[4]}${note('n2','b')}${scHtml[5]}${scHtml[6]}</section>
 <section class="split" id="split">${topo(5)}<div class="cols">
  <a class="sp a" href="#/looks"><div class="im"><img loading="lazy" src="${src('hero-look','m')}" alt=""></div><h3><span class="S">${x('sp1a')}</span><span class="G">${x('sp1b')}</span></h3><p>${x('sp1d')}</p><span class="ib">${ic('arr')}</span></a>
  <a class="sp b" href="#/catalog"><div class="im"><img loading="lazy" src="${src('puffer-black','m')}" alt=""></div><h3><span class="S">${x('sp2a')}</span><span class="G">${x('sp2b')}</span></h3><p>${x('sp2d')}</p><span class="ib">${ic('arr')}</span></a></div></section></div>
 <section class="why5" id="why5"><div class="why5-in"><h2 class="cap">${x('whyH')}</h2><ul>${x('why').map(w=>`<li>${w}</li>`).join('')}</ul></div></section>
 <section class="band dark sig" id="sig">${ptopo(9)}<div class="wrap sig-in">
  <div class="sig-tx"><header class="sh"><h2 class="two">${two(x('sigA'),x('sigB'))}</h2><p>${t('sigP')}</p></header>
   <ol class="sig-l">${L.slots.map((s,i)=>{const p=by(cfg.slots[s.k].pid),inner=`<i>${i+1}</i><span>${esc(nm(p))}</span><b>${fmtR(priceOf(p))}</b>`;return `<li style="${cfg.slots[s.k].on?"":"text-decoration:line-through;opacity:.55"}">${hsPos(L,cfg,s.k)?`<button data-a="hs" data-l="${L.id}" data-k="${s.k}">${inner}</button>`:`<a href="#/p/${p.id}" title="${esc(t('notInPhoto'))}">${inner}</a>`}</li>`}).join('')}</ol>
   <p class="sig-t"><span>${t('lookTotal')}</span><b>${fmtR(tt)}</b></p>
   <div class="hero-cta"><a class="btn gold" href="#/look/${L.id}">${t('lCustom')}</a><a class="btn line" href="#/looks">${t('allLooks')}</a></div></div>
  <div class="sig-ph" id="sigph">${lookPhoto(L,cfg,false)}</div></div></section>
 <div class="v3"><section class="coll" id="coll">${topo(29)}<div class="chead"><h2>${two(x('colA'),x('colB'))}</h2><p>${x('colD')}</p></div>
  <div class="cells">${[...P].sort((a,b)=>a.o-b.o).map(scell).join('')}</div><div class="cmore"><a class="btn gold" href="#/catalog">${x('colAll')}${ic('arr')}</a></div></section>
 <section class="hlk" id="hlk"><div class="hlk-in"><h2 class="hlk-h"><span class="G">${x('lkA')} </span><span class="S gd">${x('lkB')}</span></h2><div class="hlk-track" id="lktrack">${LOOKS.map(l=>{const c=lcfg(l.id);return `<article class="lkc"><a class="im" href="#/look/${l.id}" data-cur="${x('open')}" tabindex="-1" aria-hidden="true"><img loading="lazy" src="${src(l.img!=null?l.img:lineThumb(c.slots[l.slots[0].k]),'m')}" alt=""></a><div class="tx"><h3 class="S">${esc(nm(l))}</h3>
   <ul>${l.slots.filter(s=>c.slots[s.k].on).map(s=>{const p=by(c.slots[s.k].pid);return `<li><span>${esc(nm(p))}</span><span class="num">${num(p.price)}</span></li>`}).join('')}<li class="sum"><span>${t('lookTotal')}</span><span class="num">${fmtR(totals(lookLines(l.id)))}</span></li></ul><a class="btn gold" href="#/look/${l.id}">${t('lCustom')}</a></div></article>`}).join('')}</div></div></section></div>
 <section class="band light"><div class="wrap assist">
  <div class="as rv">${ic('ruler')}<h2 class="S">${t('asSizeH')}</h2><p>${t('asSizeP')}</p><button class="btn dark" data-a="sizes" data-tab="mine">${t(Object.values(S.sizes).some(Boolean)?'asSizeB2':'asSizeB')}</button></div>
  <div class="as rv">${ic('look')}<h2 class="S">${t('styH')}</h2><p>${t('asStyP')}</p><a class="btn dark" href="#/stylist">${t('asStyB')}</a></div></div></section>${footer()}`}

/* ================= MOTION LIFECYCLE ================= */
const MOTION={wipe:true};
let lenis=null,ctx=null,lensRaf=0,lensIdle=null,wiping=false,shownHash=null;
/* smooth scrolling only where a mouse or trackpad is used; phones keep their native momentum scrolling */
function startLenis(){if(typeof ScrollTrigger!=='undefined'){ScrollTrigger.config({ignoreMobileResize:true});if(ScrollTrigger.clearScrollMemory)ScrollTrigger.clearScrollMemory('manual')}
 if(RM()||lenis||typeof Lenis==='undefined'||matchMedia('(pointer:coarse)').matches)return;lenis=new Lenis({lerp:.11});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tm=>lenis.raf(tm*1000));gsap.ticker.lagSmoothing(0)}
/* Scroll position after a page change. Mobile Safari reports scroll late, so ScrollTrigger's refresh (or the browser) can put the old
   offset back after the new one is set; the wanted position is re-applied for a moment unless the visitor starts scrolling. */
let wantY=null,wantId=0,navPending=false;const GATE_OFF=()=>LS.get('bilcee-gate-off',1);
const rawY=y=>{if(lenis)lenis.scrollTo(y,{immediate:true,force:true});else{window.scrollTo(0,y);document.documentElement.scrollTop=y;document.body.scrollTop=y}};
const holdY=()=>{if(wantY!=null&&Math.abs(scrollY-wantY)>2)rawY(wantY)};
function toY(y,hold){rawY(y);if(!hold)return;wantY=y;const id=++wantId;
 requestAnimationFrame(()=>{holdY();requestAnimationFrame(holdY)});[90,200,360,520].forEach(ms=>setTimeout(()=>{if(id===wantId)holdY()},ms));setTimeout(()=>{if(id===wantId)wantY=null},600)}
['touchstart','wheel','keydown'].forEach(e=>addEventListener(e,()=>{wantY=null},{passive:true}));
const toEl=el=>{if(lenis)lenis.scrollTo(el,{offset:-innerHeight/3,duration:.7});else el.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'})};
function initLens(){const w=$('#hwin');cancelAnimationFrame(lensRaf);lensRaf=0;if(lensIdle){lensIdle.kill();lensIdle=null}if(!w||RM())return;
 const st={x:50,y:38,tx:50,ty:38,live:false},o={a:0};
 lensIdle=gsap.to(o,{a:Math.PI*2,duration:9,repeat:-1,ease:'none',onUpdate(){if(!st.live){st.tx=50+Math.cos(o.a)*24;st.ty=42+Math.sin(o.a*2)*26}}});
 const mv=e=>{const r=w.getBoundingClientRect();st.live=true;st.tx=(e.clientX-r.left)/r.width*100;st.ty=(e.clientY-r.top)/r.height*100};
 w.addEventListener('pointermove',mv);w.addEventListener('pointerdown',mv);w.addEventListener('pointerleave',()=>{st.live=false});
 const loop=()=>{if(!document.contains(w)){lensRaf=0;return}st.x+=(st.tx-st.x)*.12;st.y+=(st.ty-st.y)*.12;w.style.setProperty('--mx',st.x.toFixed(2)+'%');w.style.setProperty('--my',st.y.toFixed(2)+'%');lensRaf=requestAnimationFrame(loop)};
 loop()}
function heroIn(){if(RM()||!$('#hwin'))return;gsap.timeline({defaults:{ease:'power4.out'}})
 .from('.hw span',{yPercent:110,opacity:0,duration:1.1,stagger:.05},0).from('#hwin',{clipPath:'inset(100% 0% 0% 0% round 14px)',duration:1.3,ease:'power4.inOut'},.1)
 .from('#hwin img',{scale:1.25,duration:1.8},.1).from('.h-foot>*',{y:20,opacity:0,duration:.8,stagger:.08,clearProps:'transform,opacity'},.9)}
function homeScenes(){const D=DESK();
 gsap.to('.hw',{yPercent:D?-32:-60,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.to('#hwin',{yPercent:14,scale:.92,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.fromTo('.k1',{xPercent:-4},{xPercent:-34,ease:'none',scrollTrigger:{trigger:'#kin',start:'top bottom',end:'bottom top',scrub:.4}});
 gsap.fromTo('.k2',{xPercent:-38},{xPercent:-6,ease:'none',scrollTrigger:{trigger:'#kin',start:'top bottom',end:'bottom top',scrub:.4}});
 ['#kpath','#kpath2'].forEach((s,i)=>{const p=$(s),L=p.getTotalLength();gsap.set(p,{strokeDasharray:L,strokeDashoffset:L});gsap.to(p,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'#kin',start:i?'top 30%':'top 65%',end:i?'top -5%':'top 5%',scrub:.5}})});
 gsap.fromTo('.ktile',{scale:.7,rotate:-6},{scale:1.08,rotate:4,ease:'none',scrollTrigger:{trigger:'#kin',start:'top bottom',end:'bottom top',scrub:.4}});
 gsap.fromTo('#stmt .w',{opacity:.13},{opacity:1,stagger:.12,ease:'none',scrollTrigger:{trigger:'#stmt p',start:'top 82%',end:'bottom 52%',scrub:.3}});
 gsap.timeline({scrollTrigger:{trigger:'#scat',start:'top 20%',end:'bottom 80%',scrub:true}}).to({},{duration:.15}).to('#scat',{backgroundColor:'#EEF0F8',ease:'none',duration:.09}).to('#scat',{color:'#0A0E28',ease:'none',duration:.02},.185).to({},{duration:.76});
 /* header turns dark-on-light while the ivory part of the page is under it */
 ScrollTrigger.create({trigger:'#scat',start:()=>{const el=$('#scat'),r=el.getBoundingClientRect().top+scrollY,h=el.offsetHeight,a=r-innerHeight*.2,b=r+h-innerHeight*.8;return a+.2*(b-a)},endTrigger:'#split',end:'bottom 46px',invalidateOnRefresh:true,onToggle:s=>document.body.classList.toggle('lt',s.isActive)});
 $$('.snote').forEach(el=>{const b=el.classList.contains('b');gsap.fromTo(el,{rotate:b?10:-11,scale:.8},{rotate:b?2.5:-3,scale:1,ease:'none',scrollTrigger:{trigger:el,start:'top 98%',end:'top 55%',scrub:.4}})});
 $$('.sca').forEach(el=>{const sp=+el.dataset.sp*(D?1:.45);gsap.fromTo(el,{y:sp*130},{y:-sp*130,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})});
 $$('.sct').forEach(el=>{gsap.from(el.children,{y:34,opacity:0,duration:1,ease:'power3.out',stagger:.14,scrollTrigger:{trigger:el,start:'top 88%'}});if(D)gsap.fromTo(el,{y:70},{y:-70,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})});
 gsap.from('.sp h3 span',{yPercent:60,opacity:0,duration:1,ease:'power4.out',stagger:.08,scrollTrigger:{trigger:'#split',start:'top 62%'}});
 if(D){gsap.fromTo('.sp.a .im',{xPercent:-40},{xPercent:0,ease:'none',scrollTrigger:{trigger:'#split',start:'top bottom',end:'top top',scrub:true}});
  gsap.fromTo('.sp.b .im',{xPercent:40},{xPercent:0,ease:'none',scrollTrigger:{trigger:'#split',start:'top bottom',end:'top top',scrub:true}})}
 gsap.from('#sig .two span',{yPercent:70,opacity:0,duration:1,ease:'power4.out',stagger:.1,scrollTrigger:{trigger:'#sig',start:'top 70%'}});
 gsap.from('#sig .sig-l li, #sig .sig-t, #sig .hero-cta',{y:30,opacity:0,duration:.8,ease:'power3.out',stagger:.07,scrollTrigger:{trigger:'#sig .sig-l',start:'top 85%'}});
 gsap.from('#sigph',{clipPath:'inset(100% 0% 0% 0%)',duration:1.2,ease:'power4.inOut',scrollTrigger:{trigger:'#sigph',start:'top 80%'}});
 /* the photograph turns into a shop: points land one by one and the outfit total counts up */
 gsap.from('#sigph .hs',{scale:0,opacity:0,duration:.6,ease:'back.out(2.2)',stagger:.14,delay:.7,scrollTrigger:{trigger:'#sigph',start:'top 80%'}});
 const tb=$('#sig .sig-t b'),end=totals(lookLines(HOME_LOOK));
 if(tb&&end.min===end.max){const o={v:0};gsap.to(o,{v:end.min,duration:1.5,ease:'power2.out',scrollTrigger:{trigger:tb,start:'top 92%'},onUpdate(){tb.textContent=money(Math.round(o.v/1000)*1000)},onComplete(){tb.textContent=fmtR(end)}})}
 gsap.from('.chead h2 span',{yPercent:70,opacity:0,duration:1,ease:'power4.out',stagger:.1,scrollTrigger:{trigger:'#coll',start:'top 70%'}});
 ScrollTrigger.batch('#coll .cell',{start:'top 92%',once:true,onEnter:b=>gsap.from(b,{y:60,opacity:0,duration:.9,ease:'power3.out',stagger:.07,clearProps:'transform,opacity'})});
 if(D&&$('#lktrack').scrollWidth-innerWidth>40){const tr=$('#lktrack'),dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
  gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#hlk',pin:true,scrub:.6,start:'top top',end:()=>'+='+dist(),invalidateOnRefresh:true}})}
 ScrollTrigger.batch('.rv',{start:'top 90%',once:true,onEnter:b=>b.forEach(e=>e.classList.add('in'))})}
function pageIn(){
 gsap.from('.compare5 h1,.two span, .ph1 h1:not(.two), .pp h1, .lk-side h1, .co-f h1, .st-tx h1, .mg h1',{yPercent:55,opacity:0,duration:.95,ease:'power4.out',stagger:.09,clearProps:'transform,opacity'});
 gsap.from(' .duel5, #gridwrap .card, .lcards .lcard, .lk-row, .lk-ph, .gal, .st-ph, .phone, .co-s, .sty-b',{y:44,opacity:0,duration:.85,ease:'power3.out',stagger:.05,delay:.12,clearProps:'transform,opacity'})}
/* everything created here is reverted on the next call, so timelines and ScrollTriggers never pile up */
function motionOff(){if(ctx){ctx.revert();ctx=null}}
function motion(r,nav){motionOff();cancelAnimationFrame(lensRaf);lensRaf=0;if(lensIdle){lensIdle.kill();lensIdle=null}document.body.classList.remove('lt');
 if(RM()||typeof gsap==='undefined'){$$('.rv').forEach(e=>e.classList.add('in'));return}
 ctx=gsap.context(()=>{if(r.a==='')homeScenes();else if(nav)pageIn();
  if($('.vft h2'))gsap.from('.vft h2 span',{yPercent:70,opacity:0,duration:1,ease:'power4.out',stagger:.1,scrollTrigger:{trigger:'.vft',start:'top 75%'}})});
 if(r.a==='')initLens();if(ScrollTrigger.clearScrollMemory)ScrollTrigger.clearScrollMemory('manual');requestAnimationFrame(()=>{ScrollTrigger.refresh();holdY()})}
/* accent-colour wipe between pages; the page is swapped while the wipe covers the screen */
function go(){if(!$('#gate').hidden){gateToken++;gateExit?.kill();gateDone()}if(RM()||!MOTION.wipe||typeof gsap==='undefined'){onHash();shownHash=location.hash;if(parse().a===''){if(GATE_OFF())heroIn();else gate()}return}
 if(wiping){navPending=true;return}wiping=true;const w=$('#wipe');
 gsap.timeline({onComplete(){wiping=false;if(navPending||location.hash!==shownHash){navPending=false;go()}}}).set(w,{transformOrigin:'50% 100%'}).to(w,{scaleY:1,duration:.34,ease:'power3.inOut'})
  .add(()=>{onHash();shownHash=location.hash;if(parse().a===''){if(GATE_OFF())heroIn();else gate()}}).set(w,{transformOrigin:'50% 0%'}).to(w,{scaleY:0,duration:.46,ease:'power3.inOut'},'+=.04')}
function initCursor(){if(RM()||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;const c=$('#cur'),l=$('#curl');let x0=-100,y0=-100,tx=-100,ty=-100,run=false;
 const f=()=>{x0+=(tx-x0)*.22;y0+=(ty-y0)*.22;c.style.transform=`translate(${x0.toFixed(1)}px,${y0.toFixed(1)}px)`;if(Math.abs(tx-x0)+Math.abs(ty-y0)>.4)requestAnimationFrame(f);else run=false};
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;const el=e.target.closest&&e.target.closest('[data-cur]');c.classList.toggle('lab',!!el);if(el)l.textContent=el.dataset.cur;if(!run){run=true;requestAnimationFrame(f)}},{passive:true})}

/* ================= LANGUAGE GATE (first visit on the home page) ================= */
let gateToken=0,gateExit=null;const GATE={loaded:false,picked:null,at:0,opened:false};
function gate(){const g=$('#gate'),token=++gateToken;$('#langbar')?.remove();Object.assign(GATE,{loaded:false,picked:null,at:0,opened:false});g.className='gate v3';g.style.clipPath='';g.hidden=false;
 g.innerHTML=`<div class="gtop"><img src="${ASSET.WORD}" alt="BILCEE" width="402" height="76"></div>
 <button class="vgh b" data-a="pick" data-l="uz" lang="uz" aria-label="O‘zbekcha"><img class="duo" src="${src('store-night','m')}" alt=""><span class="gw G">O‘zbekcha</span><span class="gs cap"><i></i>O‘zbek tilida davom etish<i></i></span></button>
 <button class="vgh a" data-a="pick" data-l="ru" lang="ru" aria-label="Русский"><img class="duo" src="${src('hero-puffer','m')}" alt=""><span class="gw S gd">Русский</span><span class="gs cap"><i></i>Продолжить на русском<i></i></span></button>
 <div class="gg S gd" id="gg" aria-live="polite"></div>
 <div class="gc"><svg class="ringsvg" viewBox="0 0 140 140"><circle class="rb" cx="70" cy="70" r="67"/><circle class="rf" id="gring" cx="70" cy="70" r="67"/></svg><svg class="mtn" viewBox="0 0 60 28"><path id="gmt" d="M2 3 L18 3 Q27 3 27 26 M6 9 L18 9 Q24 9 24 26 M10 15 L18 15 Q21 15 21 26 M58 3 L42 3 Q33 3 33 26 M54 9 L42 9 Q36 9 36 26 M50 15 L42 15 Q39 15 39 26"/></svg><div class="gn num" id="gn">0</div></div>
 <div class="gbot cap">Tilni tanlang &nbsp;/&nbsp; Выберите язык &nbsp;·&nbsp; demo</div>`;
 OV.sync();$('.vgh',g).focus({preventScroll:true});
 if(RM()){$('#gn').textContent='100';GATE.loaded=true;return}
 const ring=$('#gring'),mt=$('#gmt'),gn=$('#gn'),C=2*Math.PI*67,ML=mt.getTotalLength(),o={v:0};
 ring.style.strokeDasharray=C;mt.style.strokeDasharray=ML;
 const draw=()=>{gn.textContent=Math.round(o.v);ring.style.strokeDashoffset=C*(1-o.v/100);mt.style.strokeDashoffset=ML*(1-o.v/100)};draw();
 /* the ring shows fonts + first photos becoming ready; nothing else is preloaded */
 const ready=Promise.all([(document.fonts&&document.fonts.ready)||0,...$$('img',g).map(i=>i.decode?i.decode().catch(()=>{}):0)]);
 gsap.to(o,{v:100,duration:1.1,ease:'power2.inOut',onUpdate:draw,onComplete(){ready.then(()=>{if(token!==gateToken||g.hidden)return;GATE.loaded=true;g.classList.add('ready');gateOpen()})}});
 if(matchMedia('(hover:hover)').matches)$$('.vgh',g).forEach(h=>{const k=h.classList.contains('a')?'hov-a':'hov-b';
  h.addEventListener('pointerenter',()=>{if(GATE.picked)return;h.classList.add('hot');g.classList.add(k)});
  h.addEventListener('pointerleave',()=>{h.classList.remove('hot');g.classList.remove(k)})});
 gsap.from('.vgh .gw, .vgh .gs',{yPercent:60,opacity:0,duration:1.1,ease:'power4.out',stagger:.08,delay:.15,clearProps:'all'})}
function gateDone(){const g=$('#gate');g.hidden=true;g.innerHTML='';g.className='';g.style.clipPath='';OV.sync();$('#app').focus({preventScroll:true})}
function gateOpen(){if(!GATE.loaded||!GATE.picked||GATE.opened)return;GATE.opened=true;const g=$('#gate');
 if(RM()){gateDone();return}
 gateExit=gsap.timeline({delay:Math.max(0,1.45-(performance.now()-GATE.at)/1000)}).to('.gc',{opacity:0,duration:.35}).to('#gg',{yPercent:-12,opacity:0,duration:.5,ease:'power2.in'},'<')
  .to(g,{clipPath:'inset(0% 0% 100% 0%)',duration:1.05,ease:'power4.inOut'},'-=.2').add(()=>{toY(0);if(parse().a==='')heroIn()},'-=.8').add(gateDone)}
function gatePick(l){if(GATE.picked)return;const g=$('#gate');GATE.picked=l;GATE.at=performance.now();
 if(!RM()){gsap.killTweensOf('.vgh .gw, .vgh .gs');gsap.set('.vgh .gw, .vgh .gs',{clearProps:'all'})}
 S.lang=l;S.visited=true;document.documentElement.lang=l;save();LS.set('bilcee-gate-off',1,1);render();
 g.classList.remove('hov-a','hov-b');g.classList.add(l==='ru'?'pick-a':'pick-b');
 const gg=$('#gg');gg.textContent=l==='ru'?'Добро пожаловать':'Xush kelibsiz';
 if(!RM())gsap.fromTo(gg,{opacity:0,yPercent:18},{opacity:1,yPercent:0,duration:.8,delay:.25,ease:'power4.out'});else gg.style.opacity=1;
 gateOpen()}

/* ================= ROUTING ================= */
function parse(){const h=(location.hash||'').replace(/^#\/?/,'').split('?')[0].split('/');let b='';try{b=decodeURIComponent(h[1]||'')}catch(e){}return {a:h[0]||'',b}}
const VIEWS={'':vHome,catalog:vCatalog,p:vProduct,looks:vLooks,look:vLook,store:vStore,saved:vSaved,checkout:vCheckout,order:vOrder,manager:vManager,stylist:vStylist};
const DARK=['','looks','look','store','catalog'];
let prev={a:null,b:''},catY=null,fx=null,first=true;
function titleFor(r){const p=r.a==='p'&&by(r.b),L=r.a==='look'&&lookBy(r.b);
 const k={catalog:'catalog',looks:'looks',store:'store',saved:'saved',checkout:'coT',order:'coT',manager:'mgrLink',stylist:'styH'}[r.a];
 return (p?nm(p)+' — ':L?nm(L)+' — ':k?t(k)+' — ':'')+'BILCEE · demo'}
function chrome(){const r=parse(),n=cartCount(),on=a=>(a==='catalog'&&(r.a==='catalog'||r.a==='p'))||(a==='looks'&&(r.a==='looks'||r.a==='look'))||a===r.a;
 $('#demotag').textContent=t('demoTag');$('.skip').textContent=t('skip');
 $('#hnav').innerHTML=['catalog','looks','store'].map(a=>`<a href="#/${a}"${on(a)?' aria-current="page"':''}>${t(a)}</a>`).join('');
 $('#hact').innerHTML=`<div class="lang" role="group" aria-label="${t('langA')}">${['uz','ru'].map(l=>`<button data-a="lang" data-l="${l}" aria-pressed="${S.lang===l}" lang="${l}" aria-label="${l==='uz'?'O‘zbekcha':'Русский'}">${l.toUpperCase()}</button>`).join('')}</div>
 <a class="hic" href="#/saved" aria-label="${t('saved')}${S.saved.length?': '+S.saved.length:''}"${on('saved')?' aria-current="page"':''}>${ic('heart')}<i${S.saved.length?'':' hidden'}>${S.saved.length}</i></a>
 <button class="hic" data-a="cart" aria-label="${t('cart')}${n?': '+n:''}">${ic('bag')}<i${n?'':' hidden'}>${n}</i></button>`;
 $('#tab').innerHTML=[['catalog','grid'],['looks','look'],['store','store'],['saved','heart']].map(([a,i])=>`<a href="#/${a}"${on(a)?' aria-current="page"':''}>${ic(i)}<span>${t(a==='saved'?'savedS':a)}</span></a>`).join('')+
 `<button data-a="cart" aria-label="${t('cart')}${n?': '+n:''}">${ic('bag')}<span>${t('cart')}</span><i${n?'':' hidden'}>${n}</i></button>`}
function render(o){o=o||{};const r=parse(),v=Object.prototype.hasOwnProperty.call(VIEWS,r.a)?VIEWS[r.a]:vNotFound,y=scrollY,app=$('#app');
 motionOff(); /* the old page's animations and ScrollTriggers go before its DOM does */
 document.body.dataset.r=r.a||'home';document.body.classList.toggle('rd',DARK.includes(r.a));
 app.innerHTML=v(r.b);chrome();document.title=titleFor(r);
 if(r.a==='p'){initGallery();const p=by(r.b);if(p&&!o.keep){S.recent=[p.id,...S.recent.filter(x=>x!==p.id)].slice(0,8);save()}}
 toY(o.keep?y:(o.restore||0),!o.keep);motion(r,!o.keep)}
function onHash(){const r=parse();
 if(prev.a==='look'&&['fit','compare','p'].includes(r.a))return5={id:prev.b,y:scrollY};if(prev.a==='catalog'&&r.a==='p')catY=scrollY;
 const restore=r.a==='look'&&return5?.id===r.b&&['fit','compare','p'].includes(prev.a)?return5.y:r.a==='catalog'&&prev.a==='p'&&catY!=null?catY:0;if(r.a==='catalog')catY=null;
 if(r.a!=='order')S.doneMsg=false;
 OV.closeAll(true);render({restore});prev=r;
 if(!first)$('#app').focus({preventScroll:true})}
/* re-render the current view in place and put keyboard focus back where it was */
const sig=el=>!el||el===document.body?null:el.id?'#'+CSS.escape(el.id):el.dataset&&(el.dataset.a||el.dataset.i)?(el.dataset.a?`[data-a="${el.dataset.a}"]`:`[data-i="${el.dataset.i}"]`)+['c','s','k','v','l','id','d','f','tab','pid'].map(k=>el.dataset[k]!=null?`[data-${k}="${CSS.escape(el.dataset[k])}"]`:'').join(''):null;
function keepFocus(fn,scope){const ae=document.activeElement,s=sig(ae),key=ae&&ae.closest&&ae.closest('[data-key]');const ks=key?`[data-key="${CSS.escape(key.dataset.key)}"] `:'';
 fn();if(s){const e=$(ks+s,scope)||$(s,scope);if(e)e.focus({preventScroll:true})}}
const rerender=()=>keepFocus(()=>render({keep:true}));
function setLang(l){if(S.lang===l)return;S.lang=l;S.visited=true;document.documentElement.lang=l;save();
 const lb=$('#langbar');if(lb)lb.remove();
 rerender();if(OV.stack.includes('ov-cart'))$('#cart').innerHTML=cartHTML();if(OV.stack.includes('ov-size'))$('#sizedlg').innerHTML=sizeDlgHTML(S.dlg.tab,S.dlg.p);if(OV.stack.includes('ov-lb'))lbRender()}

/* ================= ACCESSIBLE OVERLAYS ================= */
const OV={stack:[],
 open(id,opener){if(this.stack.includes(id))return;const el=$('#'+id);el.hidden=false;this.stack.push(id);
  el._op=opener||document.activeElement;el._sig=sig(el._op);this.sync();
  const f=$('[data-af]',el)||$('button,a[href],input,select,textarea',el);if(f)f.focus({preventScroll:true})},
 close(id,silent){id=id||this.stack[this.stack.length-1];const i=this.stack.indexOf(id);if(i<0)return;
  const el=$('#'+id);this.stack.splice(i,1);el.hidden=true;this.sync();
  if(id==='ov-size'&&!silent)render({keep:true});
  if(silent)return;let o=el._op;if(!o||!document.contains(o))o=el._sig&&$$(el._sig).find(e=>e.offsetParent!==null);
  (o||$('#app')).focus({preventScroll:true})},
 closeAll(silent){while(this.stack.length)this.close(null,silent)},
 sync(){const top=this.stack[this.stack.length-1],lock=!!top||!$('#gate').hidden;document.documentElement.classList.toggle('lock',lock);
  ['hd','app','tab'].forEach(i=>{$('#'+i).inert=lock});if(lenis){if(lock)lenis.stop();else lenis.start()}$$('.ov').forEach(o=>{o.inert=!!top&&o.id!==top})}};
function trapTab(e){const top=OV.stack[OV.stack.length-1],root=top?$('#'+top):(!$('#gate').hidden?$('#gate'):null);if(!root)return;
 const f=$$('button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]',root).filter(x=>x.offsetParent!==null);if(!f.length)return;
 const a=f[0],z=f[f.length-1];
 if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
let toastT;function toast(msg,act){const e=$('#toast');e.innerHTML=`<span>${esc(msg)}</span>`+(act?`<button class="lnk" data-a="${act.a}">${esc(act.l)}</button>`:'');
 e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),act?6500:2600)}
function copyText(s,ok){const done=()=>toast(ok||t('copied'));
 if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(s).then(done,()=>fallbackCopy(s,done));fallbackCopy(s,done)}
function fallbackCopy(s,done){const ta=document.createElement('textarea');ta.value=s;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{if(document.execCommand('copy'))done();else toast(t('copyFail'))}catch(e){toast(t('copyFail'))}ta.remove()}

/* ================= PARTIAL UPDATES ================= */
function updCounts(){const n=cartCount();$$('[data-a="cart"] i').forEach(i=>{i.textContent=n;i.hidden=!n})}
function cartChanged(){updCounts();const r=parse();
 if(OV.stack.includes('ov-cart'))keepFocus(()=>{$('#cart').innerHTML=cartHTML()},$('#cart'));
 if(r.a==='checkout'||r.a==='order'){if(!S.cart.length)render({keep:true});else{$('#cosum').innerHTML=sumHTML();if(r.a==='order'&&$('#odbody'))$('#odbody').innerHTML=orderBody()}}
 if(r.a==='manager')render({keep:true})}
function openCart(op){S.editKey=null;$('#cart').innerHTML=cartHTML();OV.open('ov-cart',op)}
function updProduct(p,gal){keepFocus(()=>{if(gal){$('#pgal').innerHTML=galleryHTML(p);initGallery()}$('#ppanel').innerHTML=panelHTML(p);$('#buybar').innerHTML=buybarHTML(p);const r6=$('#rec6');if(r6&&gal)r6.innerHTML=recHTML(p)})}
function updLook(id,photo){const L=lookBy(id),cfg=lcfg(id),r=parse();if(r.a==='look'){cfg.edited=true;const count=lookLines(id).length;$('#show5').hidden=!count;$('#lkbar button').disabled=!count}save();
 if(r.a===''){$('#sigph').innerHTML=lookPhoto(L,cfg,false);return}
 if(r.a!=='look'||r.b!==id)return;
 keepFocus(()=>{if(photo)$('#lkph').innerHTML=lookPhoto(L,cfg,true);
  $('#lklist').innerHTML=L.slots.map((s,i)=>lookRow(L,cfg,s,i)).join('');$('#lksum').innerHTML=lookSum(L,cfg);
  const tt=totals(lookLines(id));$('#lkbart').textContent=fmtR(tt);$('#lkbarn').textContent=t('lkCount',{a:lookLines(id).length,b:L.slots.length});
  const b=$('#lktot');b.classList.remove('chg');void b.offsetWidth;b.classList.add('chg')})}
function showErrs(){const d=S.draft;['name','phone','address'].forEach(k=>{const e=$('#e-'+k),i=$('#f-'+k);if(!e||!i)return;
 e.hidden=!d.err[k];e.textContent=d.err[k]?t(d.err[k]):'';i.parentNode.classList.toggle('bad',!!d.err[k]);
 if(d.err[k])i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid')})}

/* ================= LIGHTBOX ================= */
let LB={imgs:[],k:0,alt:'',z:false};
function lbRender(){const n=LB.imgs.length;
 $('#lb').innerHTML=`<button class="xbtn" data-a="ovclose" data-af aria-label="${t('close')}">${ic('x')}</button>
 <div class="lb-s${LB.z?' z':''}" id="lbs"><img src="${src(LB.imgs[LB.k],'m')}" alt="${esc(LB.alt+' — '+(LB.k+1))}"></div>
 <div class="lb-c">${n>1?`<button data-a="lbnav" data-d="-1" aria-label="${t('prev')}">${ic('back')}</button>`:''}<span aria-live="polite">${LB.k+1} / ${n}</span>
 <button data-a="lbzoom" aria-pressed="${LB.z}" aria-label="${t('zoom')}">${ic('zoom')}</button>${n>1?`<button data-a="lbnav" data-d="1" aria-label="${t('next')}">${ic('arr')}</button>`:''}</div>`}
function lbNav(d){const n=LB.imgs.length;LB.k=(LB.k+d+n)%n;LB.z=false;keepFocus(lbRender,$('#lb'))}
function initGallery(){const tr=$('#galtr'),c=$('#galc');if(tr&&c)tr.addEventListener('scroll',()=>{c.textContent=Math.round(tr.scrollLeft/tr.clientWidth)+1},{passive:true})}

/* ================= ACTIONS (one delegated listener) ================= */
let undo=null;
const lineOf=el=>{const li=el.closest('[data-key]');return li?li.dataset.key:null};
const ACT={
 skip(el,e){e.preventDefault();$('#app').focus()},
 lang(el){setLang(el.dataset.l)},
 pick(el){gatePick(el.dataset.l)},
 lbx(){const b=$('#langbar');if(b)b.remove();S.visited=true;save()},
 cart(el){openCart(el)},
 ovclose(){OV.close()},
 wish(el){const id=el.dataset.id,i=S.saved.indexOf(id);if(i<0)S.saved.unshift(id);else S.saved.splice(i,1);save();
  if(parse().a==='saved'){rerender();return}
  const on=i<0;$$(`[data-a="wish"][data-id="${id}"]`).forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',t(on?'wishOff':'wishOn')+': '+nm(by(id)))});
  $$('.hic[href="#/saved"] i').forEach(x=>{x.textContent=S.saved.length;x.hidden=!S.saved.length});toast(t(on?'wishAdded':'wishRemoved'))},
 gocat(el){S.filters.cat=el.dataset.c;S.filters.size='';S.filters.color='';S.filters.q='';save();if(parse().a==='catalog')render()},
 fcat(el){S.filters.cat=el.dataset.c;save();rerender()},
 fonly(el){Object.assign(S.filters,{cat:el.dataset.c,size:'',color:'',q:''});save();rerender()},
 fsize(el){S.filters.size=S.filters.size===el.dataset.s?'':el.dataset.s;save();rerender()},
 fcolor(el){S.filters.color=S.filters.color===el.dataset.c?'':el.dataset.c;save();rerender()},
 frm(el){S.filters[el.dataset.k]='';save();render({keep:true});$('#q').focus({preventScroll:true})},
 freset(){Object.assign(S.filters,{cat:'',size:'',color:'',q:''});save();render({keep:true});$('#q').focus({preventScroll:true})},
 ftoggle(){S.filters.open=!S.filters.open;rerender()},
 color(el){const p=by(parse().b),sel=selOf(p);if(sel.color===el.dataset.c)return;sel.color=el.dataset.c;sel.err='';
  if(sel.size&&!sizesOf(p,sel.color).includes(sel.size)){sel.err='eSizeGone';sel.size=''}updProduct(p,true)},
 model(el){const p=by(parse().b),sel=selOf(p);sel.vid=sel.vid===el.dataset.v?'':el.dataset.v;if(sel.err==='eModel')sel.err='';updProduct(p,true)},
 size(el){const p=by(parse().b),sel=selOf(p);sel.size=sel.size===el.dataset.s?'':el.dataset.s;if(sel.size)sel.err='';updProduct(p)},
 add(el){const p=by(el.dataset.id),sel=selOf(p);
  const fail=(code,q)=>{sel.err=code;updProduct(p);const f=$(q);if(f){toEl(f);f.focus({preventScroll:true})}};
  if(p.models&&!sel.vid)return fail('eModel','#modelfld .mod');
  if(!sel.size)return fail('eSize','#sizefld .sz');
  sel.err='';if(!cartAdd([{pid:p.id,vid:sel.vid,color:sel.color,size:sel.size,qty:1}]))return toast(t('eCombo'));
  updProduct(p);updCounts();openCart(el);toast(t('added'))},
 lb(el){const p=by(parse().b),sel=selOf(p),g=galOf(p,sel);LB={imgs:g.imgs,k:+el.dataset.k,alt:nm(p),z:false};lbRender();OV.open('ov-lb',el)},
 lbnav(el){lbNav(+el.dataset.d)},
 lbzoom(){LB.z=!LB.z;keepFocus(lbRender,$('#lb'));if(LB.z){const s=$('#lbs');s.scrollLeft=(s.scrollWidth-s.clientWidth)/2;s.scrollTop=(s.scrollHeight-s.clientHeight)/3}},
 share(el){const p=by(el.dataset.id),sel=selOf(p),web=/^https?:$/.test(location.protocol),text=productText(p,sel);
  if(web&&navigator.share){navigator.share({title:nm(p)+' — BILCEE',text,url:location.href}).catch(()=>{});return}
  copyText(web?text+'\n'+location.href:text,t(web?'copiedLink':'copiedDesc'))},
 copy(el){copyText(el.dataset.v,el.dataset.ok)},
 /* outfit builder */
 hs(el){const c=lcfg(el.dataset.l),L=lookBy(el.dataset.l);if(!L||!hsPos(L,c,el.dataset.k)){c.act=null;const v=c.slots[el.dataset.k];if(v)location.hash='#/p/'+v.pid;return}c.act=c.act===el.dataset.k?null:el.dataset.k;updLook(el.dataset.l,true);
  if(c.act){const h=$(`.hs[data-k="${c.act}"]`);if(h)h.focus({preventScroll:true})}},
 ltoggle(el){const v=lcfg(el.dataset.l).slots[el.dataset.k];v.on=!v.on;updLook(el.dataset.l,true)},
 lcolor(el){const c=lcfg(el.dataset.l),v=c.slots[el.dataset.k],p=by(v.pid);v.color=el.dataset.c;
  if(v.size&&!sizesOf(p,v.color).includes(v.size)){v.size='';toast(t('eSizeGone'))}updLook(el.dataset.l,true)},
 lsize(el){const v=lcfg(el.dataset.l).slots[el.dataset.k];v.size=v.size===el.dataset.s?'':el.dataset.s;updLook(el.dataset.l,false)},
 lrep(el){const c=lcfg(el.dataset.l),v=c.slots[el.dataset.k],p=by(el.dataset.pid),mine=S.sizes[p.sz],keep=v.size&&p.sizes.includes(v.size)&&by(v.pid).sz===p.sz;
  Object.assign(v,{pid:p.id,on:true,color:p.colors[0]||'',size:keep?v.size:(mine&&p.sizes.includes(mine)?mine:'')});
  updLook(el.dataset.l,true);if(!v.size)toast(t('lNeedSize',{p:nm(p)}));const f=$(`#row-${el.dataset.k} .sz`);if(f)f.focus({preventScroll:true})},
 lfocus(el){const r=$('#row-'+el.dataset.k);if(r){toEl(r);const f=$('.sz',r)||$('input',r);if(f)f.focus({preventScroll:true})}},
 lreset(el){delete S.looks[el.dataset.l];updLook(el.dataset.l,true);toast(t('lResetOk'))},
 ladd(el){const id=el.dataset.l,L=lookBy(id),c=lcfg(id),lines=lookLines(id);if(!lines.length)return toast(t('lNone'));
  const bad=L.slots.find(s=>{const v=c.slots[s.k];return v.on&&(!v.size||(by(v.pid).colors.length&&!v.color))});
  if(bad){c.err=true;c.act=null;updLook(id,true);const r=$('#row-'+bad.k);toEl(r);const f=$('.sz',r);if(f)f.focus({preventScroll:true});return toast(t('lkNeed'))}
  if(lines.some(v=>S.cart.some(w=>keyOf(v)===keyOf(w)))&&!confirm(tr5('Ayrim kiyimlar savatda bor. Yana qo‘shilsinmi?','Некоторые вещи уже в корзине. Добавить ещё?')))return;if(!cartAdd(lines))return toast(t('eCombo'));c.err=false;updLook(id,false);updCounts();openCart(el);toast(t('lAdded',{n:lines.length}))},
 /* bag */
 qty(el){cartQty(lineOf(el),+el.dataset.d);cartChanged()},
 rm(el){const k=lineOf(el),r=cartRemove(k);if(!r)return;undo={lines:[r]};S.editKey=null;cartChanged();
  const f=$('#cart .ln .lnk, #cart .btn, #cart .xbtn');if(f)f.focus({preventScroll:true});toast(t('removed',{p:nm(by(r.l.pid))}),{a:'undo',l:t('undo')})},
 undo(){if(!undo)return;undo.lines.sort((a,b)=>a.i-b.i).forEach(r=>{const f=S.cart.find(c=>keyOf(c)===keyOf(r.l));if(f)f.qty=Math.min(20,f.qty+r.l.qty);else S.cart.splice(Math.min(r.i,S.cart.length),0,r.l)});
  undo=null;save();cartChanged();$('#toast').classList.remove('on')},
 clear(){undo={lines:S.cart.map((l,i)=>({l,i}))};S.cart=[];S.editKey=null;save();cartChanged();const f=$('#cart .btn');if(f)f.focus({preventScroll:true});toast(t('cleared'),{a:'undo',l:t('undo')})},
 edit(el){const k=lineOf(el);S.editKey=S.editKey===k?null:k;keepFocus(()=>{$('#cart').innerHTML=cartHTML()},$('#cart'))},
 eset(el){const k=lineOf(el),l=S.cart.find(c=>keyOf(c)===k);if(!l||l[el.dataset.f]===el.dataset.v)return;
  const nk=cartPatch(k,{[el.dataset.f]:el.dataset.v});if(!nk)return toast(t('eCombo'));S.editKey=nk;cartChanged();
  const b=$(`#cart [data-key="${CSS.escape(nk)}"] [data-a="eset"][data-f="${el.dataset.f}"][data-v="${CSS.escape(el.dataset.v)}"]`);if(b)b.focus({preventScroll:true})},
 /* order */
 tgorder(){const text=orderText(curOrder(),S.share);if(tgLink(text).length>TG_MAX_URL)copyText(text,t('copiedOrder'));
  setTimeout(()=>{S.tgOpened=true;const b=$('#odbody');if(b)keepFocus(()=>{b.innerHTML=orderBody()},b)},60)},
 copyorder(){copyText(orderText(curOrder(),S.share),t('copiedOrder'))},
 sent(){S.cart=[];S.order=null;S.tgOpened=false;S.share=false;S.draft={name:'',phone:'',method:'delivery',address:'',comment:'',err:{},tried:false};S.doneMsg=true;save();updCounts();render();$('#app').focus({preventScroll:true})},
 tg(){},
 mgr(el){S.mgr.status=S.mgr.status===el.dataset.s?'new':el.dataset.s;rerender()},
 /* sizes */
 sizes(el){S.dlg={tab:el.dataset.tab||'mine',p:el.dataset.p||''};$('#sizedlg').innerHTML=sizeDlgHTML(S.dlg.tab,S.dlg.p);OV.open('ov-size',el)},
 sztab(el){S.dlg.tab=el.dataset.tab;keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML(S.dlg.tab,S.dlg.p)},$('#sizedlg'))},
 szset(el){const k=el.dataset.k;S.sizes[k]=S.sizes[k]===el.dataset.s?'':el.dataset.s;S.sel={};save();keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('mine',S.dlg.p)},$('#sizedlg'))},
 szclear(){S.sizes={outer:'',knit:'',trousers:'',shoes:''};S.sel={};save();$('#sizedlg').innerHTML=sizeDlgHTML('mine',S.dlg.p);$('#sizedlg .xbtn').focus();toast(t('zCleared'))},
 szfit(el){S.fit=el.dataset.v;keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('guide',S.dlg.p)},$('#sizedlg'))},
 histclear(){S.recent=[];save();rerender();toast(t('recentCleared'))},
 /* stylist */
 sty(el){S.sty.a[el.dataset.k]=el.dataset.v;S.sty.step=Math.min(4,S.sty.step+1);render({keep:true});$('#styq').focus({preventScroll:true})},
 styback(){S.sty.step=Math.max(0,S.sty.step-1);render({keep:true});$('#styq').focus({preventScroll:true})},
 styreset(){S.sty={step:0,a:{}};render({keep:true});$('#styq').focus({preventScroll:true})}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const f=ACT[el.dataset.a];if(f)f(el,e)});
document.addEventListener('keydown',e=>{
 if(e.key==='Tab')return trapTab(e);
 if(e.key==='Escape'){if(OV.stack.length)return OV.close();
  const r=parse(),id=r.a===''?HOME_LOOK:r.a==='look'?r.b:null;if(id&&S.looks[id]&&S.looks[id].act){const k=S.looks[id].act;S.looks[id].act=null;updLook(id,true);const h=$(`.hs[data-k="${k}"]`);if(h)h.focus()}return}
 if(OV.stack[OV.stack.length-1]==='ov-lb'){if(e.key==='ArrowLeft')lbNav(-1);if(e.key==='ArrowRight')lbNav(1)}});
let tsx=null;
document.addEventListener('touchstart',e=>{tsx=e.target.closest('#lbs')&&!LB.z?e.touches[0].clientX:null},{passive:true});
document.addEventListener('touchend',e=>{if(tsx==null)return;const d=e.changedTouches[0].clientX-tsx;tsx=null;if(Math.abs(d)>50&&LB.imgs.length>1)lbNav(d<0?1:-1)},{passive:true});
/* form + filter inputs */
let qT;
document.addEventListener('input',e=>{const el=e.target;
 if(el.id==='q'){clearTimeout(qT);qT=setTimeout(()=>{S.filters.q=el.value.trim().slice(0,60);save();$('#gridwrap').innerHTML=gridHTML();$('#fcount').textContent=t('items',filtered().length)},140);return}
 if(el.form&&el.form.id==='cof'&&el.type!=='radio'){const d=S.draft;d[el.name]=el.value;
  if(d.err[el.name]){const v=validate(d);if(!v[el.name]){delete d.err[el.name];showErrs()}}}});
document.addEventListener('change',e=>{const el=e.target;
 if(el.id==='sort'){S.filters.sort=el.value;save();$('#gridwrap').innerHTML=gridHTML();return}
 if(el.name==='method'&&el.form&&el.form.id==='cof'){S.draft.method=el.value;delete S.draft.err.address;$('#co-m').innerHTML=methodBlock();$('#cosum').innerHTML=sumHTML();return}
 if(el.dataset.i==='lon'){const v=lcfg(el.dataset.l).slots[el.dataset.k];v.on=el.checked;updLook(el.dataset.l,true);return}
 if(el.dataset.i==='share'){S.share=el.checked;keepFocus(()=>{$('#odbody').innerHTML=orderBody()},$('#odbody'));return}
 if(el.id==='fitp'||el.id==='fits'){if(el.id==='fitp'){S.fitP=el.value;S.fitS='';const p=by(S.fitP);$('#fits').innerHTML=`<option value="">${t('fitAny')}</option>`+p.sizes.map(z=>`<option>${z}</option>`).join('')}else S.fitS=el.value;
  $('#fitgo').href=fitLink()}});
document.addEventListener('focusout',e=>{const el=e.target;if(!el.form||el.form.id!=='cof'||!el.name||el.type==='radio')return;const d=S.draft;
 if(el.name==='phone'){const p=normPhone(el.value);if(p.ok){el.value=d.phone=p.show}}
 if(String(el.value).trim()||d.tried){const v=validate(d);if(v[el.name])d.err[el.name]=v[el.name];else delete d.err[el.name];showErrs()}});
let sending=false;
document.addEventListener('submit',e=>{if(e.target.id!=='cof')return;e.preventDefault();if(sending)return;const d=S.draft;
 $$('#cof input:not([type=radio]),#cof textarea').forEach(i=>{d[i.name]=i.value});
 d.err=validate(d);d.tried=true;showErrs();
 const bad=['name','phone','address'].find(k=>d.err[k]);if(bad){const i=$('#f-'+bad);i.focus();return}
 sending=true;const p=normPhone(d.phone);
 S.order={method:d.method,name:d.name.trim(),phoneShow:p.show,phone:p.e164,address:d.method==='delivery'?d.address.trim():'',comment:d.comment.trim()};
 S.tgOpened=false;location.hash='#/order';setTimeout(()=>{sending=false},400)});
/* broken image -> stable placeholder */
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG')return;i.style.visibility='hidden';const h=i.closest('.ph,.hero-ph,.lph,.gal-i,.lb-s');if(h)h.classList.add('noimg')},true);
addEventListener('scroll',()=>{document.body.classList.toggle('sc',scrollY>8)},{passive:true});
addEventListener('hashchange',go);

/* motion lifecycle and the language gate live in scenes.js */
function langbar(){const b=document.createElement('div');b.id='langbar';b.setAttribute('role','region');b.setAttribute('aria-label','Til / Язык');
 b.innerHTML=`<span>Til · Язык</span><button data-a="lang" data-l="uz" lang="uz">O‘zbekcha</button><button data-a="lang" data-l="ru" lang="ru">Русский</button><button class="xbtn" data-a="lbx" aria-label="OK">${ic('x')}</button>`;
 document.body.appendChild(b)}
function init(){
 ['uz'].forEach(l=>{for(const k in T[l]){const v=T[l][k];if(typeof v==='string')T[l][k]=uzq(v)}});
 P.forEach(p=>{p.uz=uzq(p.uz);(p.models||[]).forEach(m=>{m.uz=uzq(m.uz)})});LOOKS.forEach(l=>{l.uz=uzq(l.uz)});for(const c in COL)COL[c].uz=uzq(COL[c].uz);BIZ.addr.uz=uzq(BIZ.addr.uz);BIZ.mark.uz=uzq(BIZ.mark.uz);P.forEach(p=>{if(p.mat)p.mat.uz=uzq(p.mat.uz)});
 load();const fresh=!S.lang,r=parse();
 if(fresh)S.lang=(navigator.languages||[navigator.language||'']).some(x=>/^uz/i.test(x))?'uz':'ru';
 document.documentElement.lang=S.lang;if(!RM())document.documentElement.classList.add('anim');
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 startLenis();initCursor();shownHash=location.hash;
 render();prev=r;first=false;
 /* The language gate opens on the home page once per visit (sessionStorage 'bilcee-gate-off'). Shopping links bypass it. */

 if(r.a===''&&!GATE_OFF())gate();
 else{if(fresh&&!["fit","selection","look","compare"].includes(r.a))langbar();else if(!S.visited){S.visited=true;save()}if(r.a==='')heroIn()}
}
addEventListener('pageshow',e=>{if(e.persisted&&!parse().a&&$('#gate').hidden&&!GATE_OFF()){toY(0);gate()}});// V5 • shared selection model for the atelier, fitting list and portable links
const tr5=(uz,ru)=>S.lang==='uz'?uz:ru,web5=()=>/^https?:$/.test(location.protocol);
const fmt5=v=>[nm(by(v.pid)),colName(v.color),v.size].filter(Boolean).join(' · ');
const money5=()=>tr5('Budjet','Бюджет'),fit5=()=>tr5('Do‘konda ko‘rsatish','Показать в магазине'),cmp5=()=>tr5('Solishtirish','Сравнить');
let budget5='',withSizes5=false,from5='',return5=null;
const warn5=()=>tr5('O‘lchamni qayta tanlang','Выберите размер заново');
function tools5(id){return `<div class="tools5"><a href="#/compare/${id}"><svg viewBox="0 0 24 24"><path d="M3 5h7v14H3zm11 0h7v14h-7z"/></svg>${cmp5()}</a><a id="show5" href="#/fit/${id}" ${lookLines(id).length?'':'hidden'}>${fit5()} ↗</a></div>`}
function budgetHtml5(id){
 const lines=lookLines(id),tt=totals(lines),b=Number(budget5);
 if(!b||!lines.length)return '';
 const diff=b-tt.max;
 let result=b<tt.min?tr5('Budjetdan ortiq','Сверх бюджета')+' · '+money(tt.min-b):diff<0?tr5('Narxni aniqlashtiring','Уточните цену'):tr5('Qoladi','Остаток')+' · '+money(diff);
 const v=lcfg(id).slots.shoes;
 if(diff<0&&v?.on&&v.pid!==from5&&tt.max-priceOf(by(v.pid)).max<=b&&lines.length>1)result+=`<button data-a="minus5" data-l="${id}">${tr5('Oyoq kiyimsiz','Без обуви')} · ${money(tt.max-priceOf(by(v.pid)).max)} ↗</button>`;
 return result
}
function budgetBox5(id){return `<div class="budget5"><label>${money5()} <input type="text" inputmode="numeric" autocomplete="off" id="limit5" maxlength="15" value="${budget5?num(+budget5):''}" placeholder="${tr5('Ixtiyoriy','Необязательно')}"> ${t('cur')}</label><div id="left5" aria-live="polite">${budgetHtml5(id)}</div></div>`}
document.addEventListener('input',e=>{if(e.target.id==='limit5'){budget5=e.target.value.replace(/\D/g,'').slice(0,11);e.target.value=budget5?num(+budget5):'';$('#left5').innerHTML=budgetHtml5(parse().b)}})
ACT.minus5=el=>{const id=el.dataset.l;lcfg(id).slots.shoes.on=false;updLook(id,true);$('#limit5').focus({preventScroll:true})};
function alt5(id){const other=new URLSearchParams(location.hash.split('?')[1]).get('vs');return lookBy(other)&&other!==id?other:(LOOKS.find(l=>l.id!==id)||lookBy(id)).id}
function paired5(id,other){
 const c=lcfg(id),d=structuredClone(lcfg(other));if(d.edited)return d;
 for(const s of lookBy(other).slots){
   const v=c.slots[s.k],w=d.slots[s.k];if(!v||v.pid!==w.pid)continue;
   w.on=v.on;
   if(s.k!=='outer')w.color=v.color;
   if(v.size){w.size=sizesOf(by(w.pid),w.color).includes(v.size)?v.size:'';w.conflict=!w.size}
 }
 return d
}
const active5=c=>Object.values(c.slots).filter(v=>v.on).map(v=>({...v,qty:1}));
function compare5(id){
 const a=lookBy(id);if(!a)return vNotFound();
 const oid=alt5(id),b=lookBy(oid),c=lcfg(id),d=paired5(id,oid);
 const lc=active5(c),ld=active5(d),t1=totals(lc),t2=totals(ld),diff=t2.min-t1.min;
 const same=lc.filter(v=>ld.some(w=>keyOf(w)===keyOf(v)));
 function column(L,cfg,lines,i){
 const im=L.img!=null?pimg(L.img,'m',nm(L),'',true):L.slots.map(s=>pimg(lineThumb(cfg.slots[s.k]),'t','')).join('');
 return `<article><a href="#/look/${L.id}" data-a="adopt5" data-l="${L.id}"><div class="portrait5 ${L.combo?'tiles5':''}">${im}<b>0${i}</b></div><h2 class="S">${nm(L)}</h2></a><strong>${fmtR(totals(lines))}</strong>
 <a class="btn ${i===1?'line':'gold'} wide" href="#/look/${L.id}" data-a="adopt5" data-l="${L.id}">${tr5('Tanlash','Выбрать')} ↗</a></article>`}
 const keys=[...new Set([...Object.keys(c.slots),...Object.keys(d.slots)])];
 const cell=v=>v?.on?`<div>${esc(fmt5(v))}${v.conflict?'<br><em>'+warn5()+'</em>':''}</div>`:'<div>—</div>';
 return `<section class="page dark atelier5">${ptopo(13)}<div class="compare5"><a class="crumb" href="#/look/${id}">← ${nm(a)}</a>
 <h1 class="S">${tr5('Ikki obraz','Два образа')}</h1>
 <div class="switch5">${LOOKS.filter(l=>l.id!==id).map(l=>`<a href="#/compare/${id}?vs=${l.id}" aria-current="${l.id===oid}">${nm(l)}</a>`).join('')}</div>
 <div class="pair5">${column(a,c,lc,1)}${column(b,d,ld,2)}</div>
 <p class="delta5">${t1.range||t2.range?tr5('Taxminiy narxlar','Ориентировочные цены'):diff?'02  /  '+(diff>0?'+':'−')+' '+money(Math.abs(diff)):tr5('Narxi bir xil','Цена одинаковая')}</p>
 <p class="cap">${tr5('Farqli qismlar','Различия')}</p>
 ${keys.map(k=>{const v=c.slots[k],w=d.slots[k];if(!v?.on&&!w?.on||v?.on&&w?.on&&keyOf(v)===keyOf(w))return '';return '<div class="diff5">'+cell(v)+cell(w)+'</div>'}).join('')}
 ${same.length?`<p class="cap">${tr5('Ikkalasida ham','В обоих образах')}</p>${same.map(v=>'<p class="shared5">'+esc(fmt5(v))+'</p>').join('')}`:''}
 <p class="note5">${tr5('Suratlarda asl obrazlar. Narxlar tanlangan kiyimlar uchun.','На фото исходные образы. Суммы учитывают ваш выбор.')}</p></div></section>`
}
ACT.adopt5=(el,e)=>{if(e.ctrlKey||e.metaKey)return;const id=parse().b,to=el.dataset.l;if(to!==id){const d=paired5(id,to);d.edited=true;d.act=null;d.err=false;S.looks[to]=d}lcfg(id).edited=true;save()};
function url5(id,sz){
 const c=lcfg(id),parts=Object.entries(c.slots).filter(([k,v])=>v.on).map(([k,v])=>[k,v.pid,v.color,sz?v.size:''].join('.'));
 return location.href.split('#')[0]+'#/selection/'+id+'?v=1&items='+parts.join('~')
}
function decode5(id){
 const L=lookBy(id),q=new URLSearchParams(location.hash.split('?')[1]),c={slots:{},edited:true,act:null},lines=[];let bad=false;
 if(!L||q.get('v')!=='1'||!q.get('items')||location.hash.length>1024)return null;
 L.slots.forEach(s=>c.slots[s.k]={...slotDefault(s),size:'',on:false});
 for(const row of q.get('items').split('~')){
 const [k,pid,color,size]=row.split('.'),s=L.slots.find(s=>s.k===k);
 if(row.split('.').length!==4||!s||c.slots[k].on||![s.pid,...(s.alts||[])].includes(pid)){bad=true;continue}
 const p=by(pid);if(!p||color&&!p.colors.includes(color)){bad=true;continue}
 const ok=!size||sizesOf(p,color).includes(size);if(!ok)bad=true;
 c.slots[k]={pid,color,size:ok?size:'',on:true,vid:'',conflict:!ok};
 lines.push({...c.slots[k],qty:1})
 }
 return lines.length?{lines,c,bad}:null
}
function listText5(lines){
 return [tr5('Assalomu alaykum, BILCEE! Shu kiyimlarni do‘konda kiyib ko‘rmoqchiman.','Здравствуйте, BILCEE! Хочу примерить эти вещи в магазине.'),'',...lines.map((v,i)=>(i+1)+'. '+fmt5(v)+(v.size?'':' · '+tr5('O‘lchamni joyida tanlayman','Размер при примерке'))+' × '+v.qty+' — '+fmtR(lineSum(v))),'',t('total')+' · '+fmtR(totals(lines)),tr5('Shu kiyimlar mavjudmi?','Подскажите, пожалуйста, есть ли они в наличии?')].join('\n')
}
function fitting5(id,shared=false){
 const L=lookBy(id),rec=shared?decode5(id):null,lines=shared?rec?.lines:L&&lookLines(id);
 if(!lines?.length)return `<section class="page light"><div class="wrap">${hd(tr5('Tanlov topilmadi','Подборка недоступна'))}<a class="btn gold" href="#/looks">${t('looks')}</a></div></section>`;
 const msg=listText5(lines);
 return `<section class="page light fitting5"><div class="ticket5">
 <div class="top5"><a href="#/${shared?'looks':'look/'+id}">← ${shared?t('looks'):tr5('Tahrirlash','Изменить')}</a><span>BILCEE  /  0${lines.length}</span></div>
 <h1 class="S">${shared?tr5('Ulashilgan tanlov','Подборка'):tr5('Kiyib ko‘rish','Примерка')}</h1><p>${nm(L)} · ${tr5('Band qilinmagan','Без бронирования')}</p>
 ${rec?.bad?'<p role="alert">'+tr5('Ayrim tanlovlar eskirgan. O‘lchamlarni tekshiring.','Часть данных устарела. Проверьте размеры.')+'</p>':''}
 <ol>${lines.map(v=>`<li>${pimg(lineThumb(v),'t','')}<div><b>${esc(nm(by(v.pid)))}</b><small>${colName(v.color)||tr5('Rang tanlanmagan','Цвет не выбран')} · ×${v.qty}</small><span>${fmtR(lineSum(v))}</span></div><strong>${v.size||'<small>'+tr5('Joyida','На месте')+'</small>'}</strong></li>`).join('')}</ol>
 <div class="sum5"><span>${t('total')}</span><b>${fmtR(totals(lines))}</b></div>
 ${shared?`<button class="btn gold wide" data-a="use5">${tr5('Tanlovni tahrirlash','Изменить подборку')}</button>`:''}
 <div class="send5"><button class="btn line dk" data-a="copy5">${tr5('Nusxalash','Скопировать')}</button>${tga(msg,'btn gold',ic('tg')+' Telegram')}</div>
 <details><summary>${tr5('Xabar matni','Текст сообщения')}</summary><textarea aria-label="Telegram" readonly rows="8">${esc(msg)}</textarea></details>
 ${web5()&&!shared?`<div class="share5"><label><input type="checkbox" id="include5" ${withSizes5?'checked':''}> ${tr5('O‘lchamlar bilan','С размерами')}</label><button class="lnk" data-a="sharing5">${tr5('Havolani ulashish','Поделиться')} ↗</button></div><input id="link5" hidden readonly aria-label="URL">`:''}
 </div></section>`
}
ACT.copy5=()=>{const ta=$('.ticket5 textarea');ta.parentElement.open=true;ta.select();copyText(ta.value)};
ACT.use5=()=>{const id=parse().b,r=decode5(id);if(!r)return;if(lcfg(id).edited&&!confirm(tr5('Hozirgi tanlov almashtirilsinmi?','Заменить текущий выбор?')))return;S.looks[id]=r.c;save();location.hash='#/look/'+id};
ACT.sharing5=async()=>{const url=url5(parse().b,$('#include5').checked);if(navigator.share)try{await navigator.share({title:'BILCEE',url});return}catch(e){if(e.name==='AbortError')return}
 const f=$('#link5');f.hidden=false;f.value=url;f.select();copyText(url)};
document.addEventListener('change',e=>{if(e.target.id==='include5'){withSizes5=e.target.checked;$('#link5').hidden=true;$('#link5').value=''}});
Object.assign(VIEWS,{fit:id=>fitting5(id),selection:id=>fitting5(id,true),compare:compare5});DARK.push('compare');
ACT.thumb5=el=>{const g=$('#galtr');g.scrollTo({left:g.clientWidth*Number(el.dataset.k),behavior:RM()?'instant':'smooth'})};
ACT.fromproduct5=el=>{
 const id=el.dataset.l,p=by(el.dataset.pid),c=lcfg(id),sel=selOf(p);from5=p.id;
 if(c.edited)return;
 const v=Object.values(c.slots).find(v=>v.pid===p.id);if(!v)return;
 if(p.colors.includes(sel.color))v.color=sel.color;
 v.size=sizesOf(p,v.color).includes(sel.size)?sel.size:'';v.conflict=!!sel.size&&!v.size;c.edited=true;save()
};


let botBusy=false,botSent=null,pendingOrder=null;
const okey6=()=>{const o=curOrder();return JSON.stringify([o.name,o.phone,o.method,o.address||'',o.comment||'',o.lines,S.lang])};
ACT.bot6=async el=>{
 if(botBusy||!S.order||!S.cart.length)return;
 const o=curOrder(),key=okey6(),A=window.BL_API;
 if(botSent&&botSent.key===key)return;
 if(!pendingOrder||pendingOrder.key!==key)pendingOrder={key,id:crypto.randomUUID()};
 const ref='B-'+pendingOrder.id.slice(0,5).toUpperCase();
 botBusy=true;el.disabled=true;
 try{
  const items=o.lines.map(l=>{const p=by(l.pid);return {pid:p.id,cv:vOf(p,l.color,l.vid),n:nm(p),a:artOf(p),m:p.models?modelName(p,l.vid):'',c:colName(l.color),s:l.size,q:l.qty,p:fmtR(lineSum(l))}});
  const row={id:pendingOrder.id,ref,lang:S.lang==='ru'?'ru':'uz',name:o.name,phone:o.phoneShow||o.phone,method:o.method==='pickup'?'pickup':'delivery',address:o.method==='pickup'?'':(o.address||''),comment:o.comment||'',pin:null,items,total:fmtR(totals(o.lines))};
  const res=await fetch(A.u+'/rest/v1/bl_orders',{method:'POST',headers:{apikey:A.k,Authorization:'Bearer '+A.k,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(row)});
  if(!res.ok&&res.status!==409)throw Error();
  botSent={key,ref,ph4:String(o.phoneShow||o.phone||'').replace(/\D/g,'').slice(-4),st:'new'};el.textContent=(S.lang==='ru'?'Отправлено':'Yuborildi')+' · '+ref;toast(el.textContent);STK.off=false;loadStock();trackOrder6();const b=$('#odbody');if(b)keepFocus(()=>{b.innerHTML=orderBody()},b)
 }catch(e){toast(S.lang==='ru'?'Отправка не подтверждена. Свяжитесь через Telegram.':'Yuborish tasdiqlanmadi. Telegram orqali bog‘laning.');el.disabled=false}
 finally{botBusy=false}
};
/*V6*/
/* ================= V6 · ORDER STATUS FOR THE CUSTOMER ================= */
Object.assign(T.ru,{trH:'Заказ {r} принят',trP:'Администратор магазина скоро позвонит, чтобы подтвердить заказ. Статус обновляется здесь сам.',
 tr_new:'Принят',tr_called:'Подтверждён',tr_packed:'Упакован',tr_shipped:'В пути',tr_delivered:'Доставлен',tr_cancelled:'Отменён',trCancel:'Заказ отменён. Если это ошибка, напишите нам в Telegram.'});
Object.assign(T.uz,{trH:'{r} buyurtma qabul qilindi',trP:"Do'kon admini buyurtmani tasdiqlash uchun tez orada qo'ng'iroq qiladi. Holat shu yerda o'zi yangilanadi.",
 tr_new:'Qabul qilindi',tr_called:'Tasdiqlandi',tr_packed:'Qadoqlandi',tr_shipped:"Yo'lda",tr_delivered:'Yetkazildi',tr_cancelled:'Bekor qilindi',trCancel:"Buyurtma bekor qilindi. Xato bo'lsa, Telegramda yozing."});
const TR6=['new','called','packed','shipped','delivered'];
function trackHTML6(){const st=botSent.st==='accepted'?'called':botSent.st,i=TR6.indexOf(st);
 return `<div class="notice trk6" role="status" aria-live="polite"><b>${esc(t('trH',{r:botSent.ref}))}</b><p>${t(st==='cancelled'?'trCancel':'trP')}</p>
 ${st==='cancelled'?'':`<ol class="trk">${TR6.map((k,j)=>`<li class="${j<i?'done':j===i?'now':''}">${t('tr_'+k)}</li>`).join('')}</ol>`}</div>`}
let trT6=null;
async function trackOrder6(){clearTimeout(trT6);const A=window.BL_API;if(!A||!botSent)return;
 try{const r=await fetch(A.u+'/rest/v1/rpc/bl_order_status',{method:'POST',headers:{apikey:A.k,Authorization:'Bearer '+A.k,'Content-Type':'application/json'},body:JSON.stringify({p_ref:botSent.ref,p_phone4:botSent.ph4})});
  if(r.ok){const a=await r.json(),row=Array.isArray(a)&&a[0];if(row&&row.status&&row.status!==botSent.st){botSent.st=row.status;const b=$('#odbody');if(b)keepFocus(()=>{b.innerHTML=orderBody()},b);if(navigator.vibrate)try{navigator.vibrate(80)}catch(e){}}}}catch(e){}
 if(botSent&&!['delivered','cancelled'].includes(botSent.st))trT6=setTimeout(trackOrder6,document.hidden?10000:4000)}

/* ================= V6 · STOCK, NOTIFY, RECOMMENDATIONS =================
   Stock is demo data generated below. When the Supabase RPC bl_stock_all exists
   (the shop's CRM mirror), it replaces the demo numbers and is re-read every 4 s. */
Object.assign(T.ru,{stLow:'Мало',stOut:'Нет',stLegend:'Зачёркнутый размер закончился: нажмите на него, и мы сообщим, когда он появится.',
 eSoldOut:'Этот размер закончился. Выберите другой или нажмите на него, чтобы узнать о поступлении.',eSoldNow:'Выбранный размер только что закончился.',
 ntH:'Сообщить о поступлении',ntP:'{p}, размер {s}: сейчас нет в наличии. Оставьте контакт, и магазин напишет, когда размер появится.',
 ntName:'Имя',ntContact:'Телефон или Telegram',ntPh:'+998 90 123 45 67 или @username',ntSend:'Сообщите мне',
 ntOkH:'Готово',ntOk:'Когда {p} в размере {s} появится, магазин напишет вам: {c}.',ntAsked:'Вы уже ждёте этот размер. Мы сообщим.',
 eContact:'Укажите телефон (+998…) или Telegram (@username).',ntBack:'Назад к размерам',notifyA:'{s}: нет в наличии, сообщить о поступлении',
 recLook:'Дополните образ',recLookOpen:'Открыть образ',recSim:'Похожие',recPop:'Часто покупают',
 qaAdd:'Добавить в корзину',qaPick:'Выберите размер: вещь сразу попадёт в корзину.',qaOpen:'Открыть вещь',qaModel:'Сначала выберите модель на странице вещи.',
 galWorn:'Образ целиком',lnOut:'Этот размер закончился. Измените размер или удалите вещь.',cartOut:'В корзине есть размер, которого нет в наличии.',
 badgeLow:'Осталось мало',badgeOut:'Нет в наличии'});
Object.assign(T.uz,{stLow:'Oz qoldi',stOut:'Tugagan',stLegend:"Ustidan chizilgan o'lcham tugagan: ustiga bosing, kelganda xabar beramiz.",
 eSoldOut:"Bu o'lcham tugagan. Boshqasini tanlang yoki kelganda xabar olish uchun ustiga bosing.",eSoldNow:"Tanlangan o'lcham hozirgina tugadi.",
 ntH:'Kelganda xabar bering',ntP:"{p}, {s} o'lcham hozir yo'q. Kontaktingizni qoldiring, o'lcham kelganda do'kon sizga yozadi.",
 ntName:'Ismingiz',ntContact:'Telefon yoki Telegram',ntPh:'+998 90 123 45 67 yoki @username',ntSend:'Menga xabar bering',
 ntOkH:'Tayyor',ntOk:"{p} {s} o'lchamda kelganda do'kon sizga yozadi: {c}.",ntAsked:"Bu o'lchamni kutyapsiz. Kelganda xabar beramiz.",
 eContact:'Telefon (+998…) yoki Telegram (@username) kiriting.',ntBack:"O'lchamlarga qaytish",notifyA:"{s}: tugagan, kelganda xabar berish",
 recLook:"Obrazni to'ldiring",recLookOpen:'Obrazni ochish',recSim:"Shunga o'xshash",recPop:"Ko'pchilik oladi",
 qaAdd:"Savatga qo'shish",qaPick:"O'lchamni tanlang: kiyim darrov savatga tushadi.",qaOpen:'Kiyimni ochish',qaModel:'Avval kiyim sahifasida modelni tanlang.',
 galWorn:"To'liq obraz",lnOut:"Bu o'lcham tugadi. O'lchamni o'zgartiring yoki olib tashlang.",cartOut:"Savatda tugagan o'lcham bor.",
 badgeLow:'Oz qoldi',badgeOut:'Tugagan'});
I.bell='<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>';

const STK={m:{},src:'demo',off:false,poll:null};
const skey=(pid,v,s)=>pid+'|'+(v||'')+'|'+s;
const vOf=(p,color,vid)=>p.models?(vid||''):(color||'');
function hash6(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
/* demo numbers: most sizes 3–8, one size low and one sold out in most colours; two items with only 1–2 left per size */
const FEW6=['chelsi'];
function demoStock(){P.forEach(p=>{const vs=p.models?p.models.map(m=>m.id):(p.colors.length?p.colors:['']);
 vs.forEach((v,vi)=>{const sz=p.models?p.sizes:sizesOf(p,v),h=hash6(p.id+'|'+v),out=vi%3!==2?sz[h%sz.length]:null,low=sz[(h>>>7)%sz.length];
  sz.forEach(s=>{let q=3+hash6(p.id+v+s)%6;if(FEW6.includes(p.id))q=1+hash6(s+v+p.id)%2;if(s===low)q=1+(h>>>11)%2;if(s===out)q=0;STK.m[skey(p.id,v,s)]=q})})})}
demoStock();
function qtyOf(p,v,s){if(p.models&&!v)return null;const q=STK.m[skey(p.id,v,s)];return q==null?null:q}
function stOf(p,v,s){const q=qtyOf(p,v,s);return q==null?'ok':q<=0?'out':q<=2?'low':'ok'}
const totalOf=p=>Object.keys(STK.m).filter(k=>k.startsWith(p.id+'|')).reduce((a,k)=>a+STK.m[k],0);
function badgeOf(p){const ks=Object.keys(STK.m).filter(k=>k.startsWith(p.id+'|'));if(!ks.length)return '';
 if(ks.every(k=>STK.m[k]<=0))return 'out';const av=ks.filter(k=>STK.m[k]>0);return av.reduce((a,k)=>a+STK.m[k],0)/av.length<=2?'low':''}
async function loadStock(){const A=window.BL_API;if(!A||STK.off)return;
 try{const r=await fetch(A.u+'/rest/v1/rpc/bl_stock_all',{method:'POST',headers:{apikey:A.k,Authorization:'Bearer '+A.k,'Content-Type':'application/json'},body:'{}'});
  if(!r.ok){STK.off=true;return}const rows=await r.json();if(!Array.isArray(rows)||!rows.length)return;
  const m={};rows.forEach(x=>{if(x&&by(x.pid))m[skey(x.pid,x.color,x.size)]=Math.max(0,Number(x.qty)|0)});
  const changed=JSON.stringify(m)!==JSON.stringify(STK.m);STK.m=m;STK.src='crm';
  if(!STK.poll)STK.poll=setInterval(()=>{if(!document.hidden)loadStock()},4000);
  if(changed)stockChanged()}catch(e){STK.off=true}}
function stockChanged(){const r=parse();
 if(r.a==='p'){const p=by(r.b);if(p){const sel=selOf(p);if(sel.size&&stOf(p,vOf(p,sel.color,sel.vid),sel.size)==='out'){sel.size='';sel.err='eSoldNow'}updProduct(p)}}
 else if(r.a==='catalog'){const g=$('#gridwrap');if(g)g.innerHTML=gridHTML()}
 if(OV.stack.includes('ov-cart'))keepFocus(()=>{$('#cart').innerHTML=cartHTML()},$('#cart'));
 if(OV.stack.includes('ov-size')&&S.dlg&&(S.dlg.tab==='qa'))$('#sizedlg').innerHTML=sizeDlgHTML(S.dlg.tab,S.dlg.p)}
const lineOut=l=>stOf(by(l.pid),vOf(by(l.pid),l.color,l.vid),l.size)==='out';

/* size button used on the product page and in the quick-add sheet */
function szBtn(p,v,s,o){const st=stOf(p,v,s),mine=S.sizes[p.sz]===s,ask=asked6(p.id,v,s);
 if(st==='out')return `<button class="sz out${ask?' asked':''}" data-a="notify" data-id="${p.id}" data-v="${esc(v)}" data-s="${s}" aria-label="${esc(t('notifyA',{s}))}">${s}${ic('bell')}</button>`;
 return `<button class="sz${o.on?' on':''}${mine?' mine':''}${st==='low'?' low':''}" data-a="${o.act}" data-id="${p.id}" data-s="${s}"${o.v!=null?` data-v="${esc(o.v)}"`:''} aria-pressed="${!!o.on}">${s}${st==='low'?`<small>${t('stLow')}</small>`:mine?`<small>${t('yours')}</small>`:''}</button>`}

/* "Kelganda xabar bering": kept on this phone and sent to bl_notify when the server has it */
const NKEY='bilcee-notify-1';
function asked6(pid,v,s){const a=LS.get(NKEY)||[];return Array.isArray(a)&&a.some(x=>x&&x.pid===pid&&x.v===v&&x.s===s)}
function ntHTML(d){const p=by(d.p),what=nm(p)+(d.v&&!p.models?' ('+colName(d.v).toLowerCase()+')':d.v&&p.models?' ('+modelName(p,d.v)+')':'');
 const head=`<header class="dr-h"><h2 class="S" id="size-h">${t(d.ok?'ntOkH':'ntH')}</h2><button class="xbtn" data-a="ovclose" aria-label="${t('close')}">${ic('x')}</button></header>`;
 if(d.ok)return head+`<div class="dlg-b"><p>${ic('bell')} ${esc(t('ntOk',{p:what,s:d.s,c:d.ok}))}</p><div class="acts"><button class="btn dark" data-a="ovclose">${t('done')}</button>${d.back?`<button class="lnk" data-a="ntback">${t('ntBack')}</button>`:''}</div></div>`;
 const already=asked6(p.id,d.v,d.s);
 return head+`<div class="dlg-b nt6"><div class="nt-p"><span class="ph">${pimg(lineThumb({pid:p.id,color:p.models?'':d.v,vid:p.models?d.v:''}),'t','')}</span><p>${esc(t('ntP',{p:what,s:d.s}))}</p></div>
 ${already?`<p class="hint">${t('ntAsked')}</p>`:''}
 <div class="f"><label for="ntn">${t('ntName')}</label><input id="ntn" autocomplete="name" value="${esc(d.name||S.draft&&S.draft.name||'')}"></div>
 <div class="f${d.err?' bad':''}"><label for="ntc">${t('ntContact')}</label><input id="ntc" inputmode="text" autocomplete="tel" placeholder="${esc(t('ntPh'))}" value="${esc(d.contact||'')}"${d.err?' aria-invalid="true" aria-describedby="nterr"':''}></div>
 <p class="err" id="nterr" role="alert"${d.err?'':' hidden'}>${d.err?t(d.err):''}</p>
 <div class="acts"><button class="btn dark" data-a="ntsend">${ic('bell')}${t('ntSend')}</button>${d.back?`<button class="lnk" data-a="ntback">${t('ntBack')}</button>`:''}</div></div>`}

/* quick-add sheet ("+"): pick a size, the item goes straight into the bag */
function qaHTML(pid){const p=by(pid),d=S.dlg,color=d.c&&p.colors.includes(d.c)?d.c:(p.colors[0]||''),v=vOf(p,color,'');
 const im=(p.ph&&p.ph[color]&&p.ph[color][0])!=null?p.ph[color][0]:cardImgs(p)[0];
 return `<header class="dr-h"><h2 class="S" id="size-h">${t('qaAdd')}</h2><button class="xbtn" data-a="ovclose" aria-label="${t('close')}">${ic('x')}</button></header>
 <div class="dlg-b qas6"><div class="nt-p"><span class="ph">${pimg(im,'t','')}</span><p><b>${esc(nm(p))}</b><br>${fmtR(priceOf(p))}</p></div>
 ${p.models?`<p>${t('qaModel')}</p><div class="acts"><a class="btn dark" href="#/p/${p.id}" data-a="ovclose">${t('qaOpen')}</a></div>`:`
 ${p.colors.length?`<fieldset class="fld"><legend>${t('color')}: <b>${colName(color)}</b></legend><div class="sws sm">${p.colors.map(c=>`<button class="swb${color===c?' on':''}" data-a="qacol" data-c="${c}" aria-pressed="${color===c}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}" style="--c:${COL[c].hex}"><span></span></button>`).join('')}</div></fieldset>`:''}
 <fieldset class="fld"><legend>${t('size')}</legend><div class="szs">${sizesOf(p,color).map(s=>szBtn(p,v,s,{act:'qasz',v:color})).join('')}</div></fieldset>
 <p class="hint">${t('qaPick')} ${t('stLegend')}</p><div class="acts"><a class="lnk" href="#/p/${p.id}" data-a="ovclose">${t('qaOpen')}</a></div>`}</div>`}
const _sizeDlg6=sizeDlgHTML;
sizeDlgHTML=function(tab,pid){if(tab==='qa')return qaHTML(pid);if(tab==='nt')return ntHTML(S.dlg);return _sizeDlg6(tab,pid)};

function openQA(pid,color,op){S.dlg={tab:'qa',p:pid,c:color||''};$('#sizedlg').innerHTML=sizeDlgHTML('qa',pid);if(!OV.stack.includes('ov-size'))OV.open('ov-size',op)}
function validContact(v){const s=String(v||'').trim();if(/^@?[A-Za-z][A-Za-z0-9_]{4,31}$/.test(s))return s[0]==='@'?s:'@'+s;const ph=normPhone(s);return ph.ok?ph.show:''}
Object.assign(ACT,{
 qa(el,e){if(e)e.preventDefault();openQA(el.dataset.id,el.dataset.c,el)},
 qacol(el){S.dlg.c=el.dataset.c;keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('qa',S.dlg.p)},$('#sizedlg'))},
 qasz(el){const p=by(el.dataset.id),color=el.dataset.v||'';if(stOf(p,color,el.dataset.s)==='out')return;
  if(!cartAdd([{pid:p.id,vid:'',color,size:el.dataset.s,qty:1}]))return toast(t('eCombo'));
  OV.close("ov-size");updCounts();toast(t('added')+': '+nm(p)+', '+el.dataset.s,{a:'cart',l:t('cart')})},
 notify(el){const back=OV.stack.includes('ov-size')&&S.dlg&&S.dlg.tab==='qa'?{tab:'qa',p:S.dlg.p,c:S.dlg.c}:null;
  S.dlg={tab:'nt',p:el.dataset.id,v:el.dataset.v||'',s:el.dataset.s,back};$('#sizedlg').innerHTML=sizeDlgHTML('nt');
  if(!OV.stack.includes('ov-size'))OV.open('ov-size',el);else{const f=$('#ntn');if(f)f.focus({preventScroll:true})}},
 ntback(){const b=S.dlg.back;if(!b)return OV.close();S.dlg=b;keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('qa',b.p)},$('#sizedlg'))},
 ntsend(){const d=S.dlg,name=($('#ntn').value||'').trim().slice(0,60),c=validContact($('#ntc').value);d.name=name;d.contact=$('#ntc').value;
  if(!c){d.err='eContact';keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('nt')},$('#sizedlg'));$('#ntc').focus();return}
  const a=(LS.get(NKEY)||[]).filter(x=>x&&typeof x==='object').slice(-30);a.push({pid:d.p,v:d.v,s:d.s,name,contact:c,lang:S.lang,at:Date.now()});LS.set(NKEY,a);
  const A=window.BL_API;if(A)fetch(A.u+'/rest/v1/bl_notify',{method:'POST',headers:{apikey:A.k,Authorization:'Bearer '+A.k,'Content-Type':'application/json',Prefer:'return=minimal'},
   body:JSON.stringify({pid:d.p,color:d.v,size:d.s,name,contact:c,lang:S.lang==='ru'?'ru':'uz'})}).catch(()=>{});
  d.err='';d.ok=c;keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('nt')},$('#sizedlg'))}
});
/* product page: the bag button guards stock; the sticky bar opens the size sheet when no size is chosen */
const _add6=ACT.add;
ACT.add=(el,e)=>{const p=by(el.dataset.id),sel=selOf(p);
 if(!sel.size&&!p.models&&el.closest('#buybar'))return openQA(p.id,sel.color,el);
 if(sel.size&&stOf(p,vOf(p,sel.color,sel.vid),sel.size)==='out'){sel.err='eSoldOut';sel.size='';return updProduct(p)}
 return _add6(el,e)};
/* checkout and Telegram sending refuse a sold-out line */
['bot6','tgorder'].forEach(k=>{const f=ACT[k];ACT[k]=(el,e)=>{if(S.cart.some(lineOut)){toast(t('cartOut'));return openCart(el)}return f(el,e)}});

/* recommendations: complete the look, same kind first, then what most people buy */
function lookFor6(p,color){const l=p.lk&&p.lk[color]&&p.lk[color][1];return (l&&lookBy(l))||LOOKS.find(L=>L.slots.some(s=>s.pid===p.id))||null}
function qaCard(p,color){const im=(color&&p.ph&&p.ph[color]&&p.ph[color][0]!=null)?p.ph[color][0]:cardImgs(p)[0];
 return `<article class="card qc"><a class="ph" href="#/p/${p.id}" tabindex="-1" aria-hidden="true">${pimg(im,'t','')}</a>
 <button class="qa6" data-a="qa" data-id="${p.id}" data-c="${color||''}" aria-label="${esc(t('qaAdd')+': '+nm(p))}">${ic('plus')}</button>
 <div class="ci"><h3><a href="#/p/${p.id}">${esc(nm(p))}</a></h3><p class="pr">${fmtR(priceOf(p))}</p>${color?`<p class="sw"><i style="background:${COL[color].hex}"></i><span>${colName(color)}</span></p>`:''}</div></article>`}
function recHTML(p){const sel=selOf(p),L=lookFor6(p,sel.color),out=[];
 if(L){const items=L.slots.filter(s=>s.pid!==p.id).map(s=>qaCard(by(s.pid),s.color));
  if(items.length)out.push(`<div class="wrap rel rec6">${hd(t('recLook'),`<a class="lnk" href="#/look/${L.id}">${t('recLookOpen')}: ${esc(nm(L))} ${ic('arr')}</a>`)}<div class="rrow">${items.join('')}</div></div>`)}
 const shared=x=>x.colors.filter(c=>p.colors.includes(c)).length;
 const sim=P.filter(x=>x.id!==p.id&&x.cat===p.cat).sort((a,b)=>shared(b)-shared(a)||Math.abs(a.price-p.price)-Math.abs(b.price-p.price)).slice(0,8);
 const used=new Set([p.id,...sim.map(x=>x.id),...(L?L.slots.map(z=>z.pid):[])]);
 const pop=P.filter(x=>!used.has(x.id)).sort((a,b)=>a.o-b.o).slice(0,8);
 if(sim.length)out.push(`<div class="wrap rel">${hd(t('recSim'))}<div class="rrow">${sim.map(x=>qaCard(x,'')).join('')}</div></div>`);
 if(pop.length)out.push(`<div class="wrap rel">${hd(t('recPop'))}<div class="rrow">${pop.map(x=>qaCard(x,'')).join('')}</div></div>`);
 return out.join('')}
/* a saved size that is sold out is never pre-selected; looks drop sold-out sizes before adding */
const _selOf6=selOf;selOf=function(p){const n=!S.sel[p.id],sel=_selOf6(p);if(n&&sel.size&&stOf(p,vOf(p,sel.color,sel.vid),sel.size)==='out')sel.size='';return sel};
const _ladd6=ACT.ladd;ACT.ladd=(el,e)=>{const c=lcfg(el.dataset.l);Object.values(c.slots).forEach(v=>{if(v.on&&v.size&&stOf(by(v.pid),v.color,v.size)==='out')v.size=''});return _ladd6(el,e)};
/* first stock read; polling starts only if the server answers */
setTimeout(loadStock,1200);

/*V7*/
/* ================= V7 · BROWSING TOUCHES (Session C) ================= */
/* demo article codes until the shop's CRM codes arrive */
const ART7={puxovik:'BL-101',zip:'BL-102',sviter:'BL-201',jinsi:'BL-301',loafer:'BL-401',chelsi:'BL-402'};
const artOf=p=>(p&&ART7[p.id])||'';
const lookNo=L=>LOOKS.indexOf(L)+1;
const nmL7=L=>'№'+lookNo(L)+' '+nm(L);
/* "new" = the newest posts in the shop's channel: the puffer and the fur slip-ons */
const NEW7=new Set(['puxovik','loafer']);
const S7={big:false,io:false};try{S7.big=localStorage.getItem('bilcee-grid-1')==='big'}catch(e){}
Object.assign(T.ru,{art7:'Артикул',new7:'Новинка',grid7:'Крупные фото',pop7:'Быстрый поиск',lno7:'Образ №{k}',
 inst7:'Есть ли в магазине?',instPick7:'Выберите модель, и мы покажем, какие размеры есть в магазине.',instHas7:'есть',instFew7:'осталось {q}',instOut7:'нет',instNum7:'{q} шт.',
 instP7:'Можно примерить в магазине: {a}, ежедневно {o}–{c}.',instDemo7:'Остатки показаны для демонстрации.',
 seen7:'Вы смотрели',fit7:'Подойдёт к этому',later7:'Куплю позже',laterT7:'Перенесено в «Избранное»',tile7:'Смотреть образ'});
Object.assign(T.uz,{art7:'Artikul',new7:'Yangi',grid7:'Katta rasmlar',pop7:'Tez qidirish',lno7:'Obraz №{k}',
 inst7:"Do'konda bormi?",instPick7:"Modelni tanlang, do'konda qaysi o'lchamlar borligini ko'rsatamiz.",instHas7:'bor',instFew7:'{q} ta qoldi',instOut7:"yo'q",instNum7:'{q} ta',
 instP7:"Do'konda kiyib ko'rish mumkin: {a}, har kuni {o}–{c}.",instDemo7:"Qoldiq namoyish uchun ko'rsatilgan.",
 seen7:"Siz ko'rgan kiyimlar",fit7:'Bunga mos keladi',later7:'Keyinroq olaman',laterT7:"«Saqlanganlar»ga o'tkazildi",tile7:"Obrazni ko'rish"});
I.sq7='<rect x="5" y="5" width="14" height="14"/>';
const POP7={uz:['puxovik','kurtka','sviter','jinsi','chelsi'],ru:['пуховик','куртка','свитер','джинсы','челси']};

/* catalogue: "new" label, a look tile inside the grid, big-photo toggle, popular searches */
const _card7=card;card=function(p){let h=_card7(p);
 if(!badgeOf(p)&&NEW7.has(p.id))h=h.replace('</a>',`<span class="bdg6 new7">${t('new7')}</span></a>`);return h};
function tile7(L){const cfg=lcfg(L.id),tt=totals(lookLines(L.id));
 const ph=L.img!=null?pimg(L.img,'m',''):L.slots.map(s=>pimg(lineThumb(cfg.slots[s.k]),'t','')).join('');
 return `<a class="tile7${L.img!=null?'':' combo'}" href="#/look/${L.id}" data-cur="${x('open')}"><span class="ph">${ph}</span>
 <span class="t7"><i>${t('lno7',{k:lookNo(L)})}</i><b class="S">${esc(nm(L))}</b><small>${L.slots.filter(s=>cfg.slots[s.k].on).map(s=>esc(nm(by(cfg.slots[s.k].pid)))).join(' · ')}</small><span class="lc-p">${fmtR(tt)}</span><span class="lnk">${t('tile7')} ${ic('arr')}</span></span></a>`}
const _grid7=gridHTML;gridHTML=function(){const h=_grid7(),list=filtered();
 if(list.length<3)return h;const ids=new Set(list.map(p=>p.id));
 const ls=LOOKS.filter(L=>L.slots.some(s=>ids.has(s.pid))).sort((a,b)=>(b.img!=null)-(a.img!=null));if(!ls.length)return h;
 const cards=list.map(card),out=[];cards.forEach((c,i)=>{out.push(c);if((i+1)%6===0&&i<cards.length-1&&ls[(i+1)/6-1])out.push(tile7(ls[(i+1)/6-1]))});
 if(list.length<7)out.push(tile7(ls[0]));
 return h.replace(cards.join(''),out.join(''))};
const _vCat7=vCatalog;vCatalog=function(){const f=S.filters;let h=_vCat7();
 h=h.replace('<label class="sort">',`<button class="fbtn g7" data-a="grid7" aria-pressed="${S7.big}" aria-label="${esc(t('grid7'))}" title="${esc(t('grid7'))}">${ic(S7.big?'grid':'sq7')}</button><label class="sort">`);
 h=h.replace('<div id="gridwrap">',`<div class="pop7"${f.q?' hidden':''}><span>${t('pop7')}:</span>${POP7[S.lang==='ru'?'ru':'uz'].map(q=>`<button class="chip" data-a="q7" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div><div id="gridwrap"${S7.big?' class="big"':''}>`);
 return h};
ACT.grid7=el=>{S7.big=!S7.big;try{localStorage.setItem('bilcee-grid-1',S7.big?'big':'')}catch(e){}
 const g=$('#gridwrap');if(g)g.classList.toggle('big',S7.big);el.setAttribute('aria-pressed',S7.big);el.innerHTML=ic(S7.big?'grid':'sq7')};
ACT.q7=el=>{S.filters.q=el.dataset.q;save();render({keep:true})};

/* product: article code, "is it in the store?", recently viewed */
function inst7(p){const sel=selOf(p),v=vOf(p,sel.color,sel.vid);
 if(p.models&&!sel.vid)return `<p>${t('instPick7')}</p>`;
 const rows=sizesOf(p,sel.color).map(s=>{const q=qtyOf(p,v,s),st=stOf(p,v,s);
  return `<li class="${st}${sel.size===s?' on':''}"><b>${s}</b><span>${st==='out'?t('instOut7'):q==null?t('instHas7'):st==='low'?t('instFew7',{q}):t('instNum7',{q})}</span></li>`}).join('');
 return `<ul class="inst7">${rows}</ul><p>${t('instP7',{a:esc(BIZ.addr[S.lang]),o:BIZ.open,c:BIZ.close})}</p><p class="hint">${t('instDemo7')}</p>`}
const _panel7=panelHTML;panelHTML=function(p){let h=_panel7(p);
 h=h.replace('</h1>',`</h1><p class="art7">${t('art7')}: <span>${artOf(p)}</span></p>`);
 h=h.replace('<div class="acc">',`<div class="acc"><details class="in7"${S7.io?' open':''}><summary data-a="inst7">${ic('store')}${t('inst7')}</summary>${inst7(p)}</details>`);
 return h};
ACT.inst7=el=>{const d=el.parentElement;S7.io=!d.open};
const _vProd7=vProduct;vProduct=function(id){let h=_vProd7(id);const p=by(id);if(!p)return h;
 const seen=S.recent.filter(x=>x!==id).map(by).filter(Boolean).slice(0,8);
 if(seen.length)h=h.replace('</section><div class="buybar"',`<div class="wrap rel">${hd(t('seen7'))}<div class="rrow">${seen.map(x=>qaCard(x,'')).join('')}</div></div></section><div class="buybar"`);
 return h};

/* look numbers (Obraz №1, №2; easy to remove) */
const _lcard7=lookCard;lookCard=function(L){return _lcard7(L).replace('<span class="lc-t">',`<span class="lc-t"><i class="lno7">${t('lno7',{k:lookNo(L)})}</i>`)};
const _vLook7=vLook;vLook=function(id){const L=lookBy(id);let h=_vLook7(id);if(L)h=h.replace('<h1 class="S">',`<p class="lno7">${t('lno7',{k:lookNo(L)})}</p><h1 class="S">`);return h};

/* order texts carry the article code */
const _lineText7=lineText;lineText=function(l,i){const p=by(l.pid),a=_lineText7(l,i).split('\n');a.splice(1,0,t('art7')+': '+artOf(p));return a.join('\n')};

/* cart: "buy later" and one row that goes with what's in the cart */
const _lineHTML7=lineHTML;lineHTML=function(l){return _lineHTML7(l).replace('<button class="lnk" data-a="rm">',`<button class="lnk" data-a="later7">${t('later7')}</button><button class="lnk" data-a="rm">`)};
function fit7(){const inCart=new Set(S.cart.map(l=>l.pid)),seen=new Set(),out=[];
 LOOKS.filter(L=>L.slots.some(s=>inCart.has(s.pid))).forEach(L=>L.slots.forEach(s=>{if(!inCart.has(s.pid)&&!seen.has(s.pid)){seen.add(s.pid);out.push([by(s.pid),s.color])}}));
 return out.slice(0,6)}
const _cartHTML7=cartHTML;cartHTML=function(){let h=_cartHTML7();if(!S.cart.length)return h;const f=fit7();
 if(f.length)h=h.replace('<footer class="dr-f">',`<div class="fit7"><h3 class="S">${t('fit7')}</h3><div class="rrow">${f.map(([p,c])=>qaCard(p,c)).join('')}</div></div><footer class="dr-f">`);
 return h};
ACT.later7=el=>{const k=lineOf(el),r=cartRemove(k);if(!r)return;const pid=r.l.pid;if(!S.saved.includes(pid))S.saved=[pid,...S.saved].slice(0,40);S.editKey=null;save();cartChanged();chrome();toast(t('laterT7'))};
/* the router holds the original view functions, so point it at the V7 versions */
Object.assign(VIEWS,{catalog:vCatalog,p:vProduct,look:vLook});

ACT.budget5=()=>{const f=$('#limit5');toEl(f);f.focus({preventScroll:true})};init();

