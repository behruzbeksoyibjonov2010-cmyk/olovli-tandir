export type RecipeCategory = 'Nonlar' | 'Somsalar' | 'Pishiriqlar';

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  note?: string;
}

export interface RecipeStep {
  title: string;
  detail: string;
  durationMin?: number;
}

export interface Recipe {
  id: string;
  title: string;
  category: RecipeCategory;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  baseServings: number;
  unitLabel: string;
  prepTimeMin: number;
  bakeTimeMin: number;
  ovenTempC: number;
  bakeTimes: string[];
  featured: boolean;
  ingredients: Ingredient[];
  steps: RecipeStep[];
  bakerTip: string;
}

export interface BakingWave {
  time: string;
  title: string;
  ovenTempC: number;
  items: string[];
  note: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  details: string;
  image: string;
  imageAlt: string;
  recipeId?: string;
  spanWide?: boolean;
}

export const HERO_IMAGE = '/src/assets/images/hero_tandir_oven_1796734203775.jpg';

export const RECIPES: Recipe[] = [
  {
    id: 'obi-non',
    title: 'An’anaviy Obi Non',
    category: 'Nonlar',
    subtitle: 'Chekich izli qarsildoq chetlar va kunjut sepilgan mayin o‘rta',
    description:
      'O‘zbek nonvoyxonasining yuragi — 320 darajada qizdirilgan sopol tandirda yopilgan, tashqarisi qizil-tillarang, ichi esa momiq va xushbo‘y obi non retsepti.',
    image: '/src/assets/images/dish_obi_non_1796734204691.jpg',
    imageAlt: 'Qizdirilgan tosh ustida chekich bosilgan va kunjut sepilgan issiq obi non',
    baseServings: 6,
    unitLabel: 'dona non',
    prepTimeMin: 90,
    bakeTimeMin: 12,
    ovenTempC: 320,
    bakeTimes: ['08:00', '12:00', '16:30', '18:00'],
    featured: true,
    ingredients: [
      { name: 'Oliy navli bug‘doy uni', amount: 1500, unit: 'g' },
      { name: 'Iliq suv', amount: 850, unit: 'ml' },
      { name: 'Quruq xamirturush (yoki achitqi)', amount: 14, unit: 'g' },
      { name: 'Mayda tuz', amount: 28, unit: 'g' },
      { name: 'Oq va qora kunjut', amount: 30, unit: 'g', note: 'ustiga sepish uchun' },
      { name: 'Sut yoki qatiq zardobi', amount: 60, unit: 'ml', note: 'yuziga surish uchun' },
    ],
    steps: [
      {
        title: 'Xamirturushni faollashtirish',
        detail: 'Iliq suvga xamirturush va bir chimdim un aralashtirib, 15 daqiqa ko‘pik hosil bo‘lguncha tindiring.',
        durationMin: 15,
      },
      {
        title: 'Xamir qorish va oshirish',
        detail: 'Elangan un, tuz va xamirturushli suvni qo‘shib 12 daqiqa elastik xamir mushtlang. Ustini yopib 60 daqiqa iliq joyda oshiring.',
        durationMin: 60,
      },
      {
        title: 'Zuvala va chekich urish',
        detail: 'Xamirni teng bo‘laklarga bo‘lib zuvala yasang, chetini qalinroq qilib o‘rtasini yoying va chekich bilan naqsh urib chiqing.',
        durationMin: 15,
      },
      {
        title: 'Tandirda yopish',
        detail: 'Orqa tarafiga namakob suv sepib qizigan tandir devoriga yopishtiring. 10–12 daqiqada tillarang tusga kirganda uzib oling.',
        durationMin: 12,
      },
    ],
    bakerTip:
      'Non yuzasi yaltiroq va qizg‘ish chiqishi uchun tandirga yopishdan oldin o‘rtasiga iliq sut surib, kunjut seping.',
  },
  {
    id: 'tandir-somsa',
    title: 'Go‘shtli Tandir Somsa',
    category: 'Somsalar',
    subtitle: 'Qat-qat qarsildoq xamir va shirador to‘g‘ralgan qo‘y go‘shti',
    description:
      'Qora sedana sepilgan, tandir cho‘g‘ining taftida pishib yetilgan xushbo‘y go‘shtli somsa. Har bir bo‘lagida zira va qovurilgan piyozning boy ta’mi mujassam.',
    image: '/src/assets/images/dish_tandir_somsa_1796734204516.jpg',
    imageAlt: 'Qora sopol laganda usti sedana sepilgan va o‘rtasidan bo‘lingan issiq tandir somsa',
    baseServings: 12,
    unitLabel: 'dona somsa',
    prepTimeMin: 75,
    bakeTimeMin: 22,
    ovenTempC: 310,
    bakeTimes: ['10:00', '12:00', '16:30', '18:00'],
    featured: true,
    ingredients: [
      { name: 'Bug‘doy uni', amount: 800, unit: 'g' },
      { name: 'Sovuq suv', amount: 340, unit: 'ml' },
      { name: 'Tuz (xamir va qiyma uchun)', amount: 20, unit: 'g' },
      { name: 'Sariyog‘ (qatlam uchun)', amount: 150, unit: 'g', note: 'eritilgan' },
      { name: 'Qo‘y yoki mol go‘shti', amount: 750, unit: 'g', note: 'mayda kubik to‘g‘ralgan' },
      { name: 'Piyoz', amount: 600, unit: 'g', note: 'yupqa yarim halqa' },
      { name: 'Dumba yog‘i', amount: 100, unit: 'g' },
      { name: 'Zira va qora murch', amount: 12, unit: 'g' },
      { name: 'Tuxum sarig‘i va qora sedana', amount: 45, unit: 'g', note: 'ustiga surish uchun' },
    ],
    steps: [
      {
        title: 'Qattiq xamir va yog‘li qatlam',
        detail: 'Un, suv va tuzdan zich xamir qoring, 20 daqiqa tindiring. Yupqa yoyib, eritilgan sariyog‘ suring va rulet qilib o‘rab sovutkichda 30 daqiqa ushlang.',
        durationMin: 50,
      },
      {
        title: 'Shirador qiyma tayyorlash',
        detail: 'To‘g‘ralgan go‘sht, dumba, piyoz, tuz, ezilgan zira va murchni qo‘lda yaxshilab aralashtiring.',
        durationMin: 15,
      },
      {
        title: 'Somsa tugish',
        detail: 'Ruletni bo‘laklarga kesib doira shaklida yoying, qiyma solib uchburchak shaklda mahkam tuging. Yuzasiga tuxum sarig‘i va sedana seping.',
        durationMin: 20,
      },
      {
        title: 'Tandir devorida pishirish',
        detail: 'Somsaning tagini suvlab tandirga yopishtiring. Cho‘g‘ ustida 20–22 daqiqa qizarguncha pishiring.',
        durationMin: 22,
      },
    ],
    bakerTip:
      'Go‘shtni qiymalagichdan chiqarmasdan pichoqda mayda to‘g‘rash somsaning ichidagi tabiiy shiraning saqlanib qolishini ta’minlaydi.',
  },
  {
    id: 'yog-patir',
    title: 'Qo‘y Yog‘li Shohona Patir',
    category: 'Nonlar',
    subtitle: 'Qatlamli mayin xamir va qo‘lda chimchilab bezatilgan chetlar',
    description:
      'Bayram dasturxonlarining bezagi bo‘lgan qo‘y yog‘li patir. Xamiriga sut va eritilgan sariyog‘ qo‘shilgani sababli uzoq vaqt yumshoq va xushbo‘y saqlanadi.',
    image: '/src/assets/images/dish_yog_patir_1796734204160.jpg',
    imageAlt: 'Yong‘oq taxtasi ustida chetlari naqshlangan tillarang qo‘y yog‘li patir non',
    baseServings: 4,
    unitLabel: 'dona patir',
    prepTimeMin: 95,
    bakeTimeMin: 16,
    ovenTempC: 290,
    bakeTimes: ['08:00', '12:00', '16:30'],
    featured: false,
    ingredients: [
      { name: 'Oliy navli un', amount: 1200, unit: 'g' },
      { name: 'Iliq sut', amount: 550, unit: 'ml' },
      { name: 'Eritilgan qo‘y yog‘i yoki sariyog‘', amount: 180, unit: 'g' },
      { name: 'Xamirturush', amount: 10, unit: 'g' },
      { name: 'Tuz', amount: 22, unit: 'g' },
      { name: 'Kunjut va sedana', amount: 25, unit: 'g' },
    ],
    steps: [
      {
        title: 'Sutli xamir qorish',
        detail: 'Iliq sutga xamirturush, tuz va eritilgan yog‘ni aralashtirib, un bilan silliq, yumshoq xamir qoring.',
        durationMin: 15,
      },
      {
        title: 'Tindirilgan oshirish',
        detail: 'Xamirni 1 soat oshirib, orasida bir marta mushtlab havosini chiqaring.',
        durationMin: 60,
      },
      {
        title: 'Naqsh solish va chekichlash',
        detail: '4 ta katta zuvala yasab, chetlarini barmoqlar bilan chimchilab bezang. O‘rtasini zich chekichlab, ustiga yog‘ suring.',
        durationMin: 20,
      },
      {
        title: 'O‘rtacha haroratda yopish',
        detail: '290°C haroratdagi tandirda 15–16 daqiqa sekinroq pishirib, qizarishi bilan chiqaring.',
        durationMin: 16,
      },
    ],
    bakerTip:
      'Patir pishib chiqqandan so‘ng issiq holatida yuzasiga bir qoshiq eritilgan sariyog‘ surilsa, qobig‘i yanada yaltiroq va yumshoq bo‘ladi.',
  },
  {
    id: 'qarsildoq-qatlama',
    title: 'Olovda Pishgan Qatlama',
    category: 'Pishiriqlar',
    subtitle: 'Spiral qatlamlar, eritilgan sariyog‘ va yirik dengiz tuzi ta’mi',
    description:
      'Ertalabki choy va qaymoq bilan tortiladigan klassik o‘zbek qatlamasi. Yupqa yoyilib sariyog‘ bilan o‘ralgan xamir pishganda o‘nlab qarsildoq qatlamlarga ajraladi.',
    image: '/src/assets/images/dish_qatlama_1796734203657.jpg',
    imageAlt: 'Qora sopol likopchada sariyog‘ surilgan spiralsimon qarsildoq qatlama',
    baseServings: 6,
    unitLabel: 'dona qatlama',
    prepTimeMin: 55,
    bakeTimeMin: 14,
    ovenTempC: 220,
    bakeTimes: ['08:00', '14:30'],
    featured: false,
    ingredients: [
      { name: 'Bug‘doy uni', amount: 750, unit: 'g' },
      { name: 'Iliq suv', amount: 380, unit: 'ml' },
      { name: 'Tuz', amount: 14, unit: 'g' },
      { name: 'Sariyog‘ (qatlamlar orasiga)', amount: 200, unit: 'g' },
      { name: 'Yirik tuz va piyoz ko‘ki (ixtiyoriy)', amount: 15, unit: 'g' },
    ],
    steps: [
      {
        title: 'Mayin xamir tayyorlash',
        detail: 'Un, suv va tuzdan silliq xamir qorib, sochiq ostida 25 daqiqa tindiring.',
        durationMin: 25,
      },
      {
        title: 'Yupqa yoyish va yog‘lash',
        detail: 'Xamirni iloji boricha yupqa qilib yoying, yuzasini teng qatlamda sariyog‘ bilan yog‘lang.',
        durationMin: 15,
      },
      {
        title: 'Spiral o‘rash va yoyish',
        detail: 'Uzun tasma qilib kesib spiral shaklida o‘rang, 15 daqiqa tindirib kaft bilan 1 sm qalinlikda yoying.',
        durationMin: 15,
      },
      {
        title: 'Qizigan tova yoki tandirda pishirish',
        detail: 'Har ikki tomonini o‘rtacha olovda 6–7 daqiqadan oltin rangga kirguncha pishiring.',
        durationMin: 14,
      },
    ],
    bakerTip:
      'Qatlama qatlamlari yaxshi ochilishi uchun spiral o‘ralgan xamirni darhol emas, 15 daqiqa tindirgandan keyin yoying.',
  },
  {
    id: 'jizzali-gijda-non',
    title: 'Jizzali Gijda Non',
    category: 'Nonlar',
    subtitle: 'Baland qirrali gijda xamir va qovurilgan xushbo‘y jizza',
    description:
      'Tandirning eng baland cho‘g‘ida pishiriladigan, qalin hoshiyali va ichiga mayda qovurilgan jizza qo‘shilgan to‘yimli milliy non.',
    image: '/src/assets/images/dish_gijda_non_1796734206004.jpg',
    imageAlt: 'Tandir yonidagi tosh ustida turgan qalin hoshiyali issiq jizzali gijda non',
    baseServings: 4,
    unitLabel: 'dona non',
    prepTimeMin: 100,
    bakeTimeMin: 14,
    ovenTempC: 330,
    bakeTimes: ['10:00', '14:30'],
    featured: false,
    ingredients: [
      { name: 'Bug‘doy uni', amount: 1200, unit: 'g' },
      { name: 'Iliq suv', amount: 640, unit: 'ml' },
      { name: 'Mayda to‘g‘ralgan qovurilgan jizza', amount: 220, unit: 'g' },
      { name: 'Quruq xamirturush', amount: 12, unit: 'g' },
      { name: 'Tuz', amount: 24, unit: 'g' },
      { name: 'Kunjut va qora murch', amount: 20, unit: 'g' },
    ],
    steps: [
      {
        title: 'Jizzali xamir qorish',
        detail: 'Un, suv, tuz va xamirturushdan o‘rtacha zichlikda xamir qoring; oshish arafasida sovugan jizzani xamirga qo‘shib mushtlang.',
        durationMin: 20,
      },
      {
        title: 'Uzoq oshirish',
        detail: 'Jizzaning yog‘i xamirga singishi uchun iliq joyda 70 daqiqa oshiring.',
        durationMin: 70,
      },
      {
        title: 'Gijda shaklini berish',
        detail: 'Chetlarini baland va do‘ng qoldirib, o‘rtasini chuqurroq yoying. Chekich urib, kunjut va murch seping.',
        durationMin: 10,
      },
      {
        title: 'Yuqori haroratda yopish',
        detail: '330°C tandir devoriga yopib, 14 daqiqada qizarib qarsildoq bo‘lganda uzib oling.',
        durationMin: 14,
      },
    ],
    bakerTip:
      'Gijda nonining chetlari cho‘kib ketmasligi uchun xamirga jizzani iliq emas, to‘liq sovigan holatda qo‘shing.',
  },
];

export const BAKING_SCHEDULE: BakingWave[] = [
  {
    time: '08:00',
    title: 'Eshiklar ochiladi — Ertalabki birinchi tandir',
    ovenTempC: 320,
    items: ['An’anaviy Obi Non', 'Qo‘y Yog‘li Shohona Patir', 'Olovda Pishgan Qatlama'],
    note: 'Biz 8:00 da ochilamiz: tonggi choy uchun ilk issiq nonlar tandirdan uziladi.',
  },
  {
    time: '10:00',
    title: 'Choshgohgi somsa va gijda to‘lqini',
    ovenTempC: 315,
    items: ['Go‘shtli Tandir Somsa', 'Jizzali Gijda Non'],
    note: 'Cho‘g‘ tinib, somsa va qalin nonlar bir tekis qizaradigan palla.',
  },
  {
    time: '12:00',
    title: 'Tushlik dasturxoni partiyasi',
    ovenTempC: 325,
    items: ['An’anaviy Obi Non', 'Go‘shtli Tandir Somsa', 'Qo‘y Yog‘li Shohona Patir'],
    note: 'Kun davomidagi eng katta issiq partiya va yangi uzilgan somsalar.',
  },
  {
    time: '14:30',
    title: 'Peshin pishiriqlari',
    ovenTempC: 280,
    items: ['Olovda Pishgan Qatlama', 'Jizzali Gijda Non'],
    note: 'O‘rtacha taftda pishadigan sariyog‘li qatlama va jizzali non.',
  },
  {
    time: '16:30',
    title: 'Kechki oilaviy dasturxon',
    ovenTempC: 315,
    items: ['An’anaviy Obi Non', 'Qo‘y Yog‘li Shohona Patir', 'Go‘shtli Tandir Somsa'],
    note: 'Ishdan qaytish vaqtiga mo‘ljallangan issiq non va somsa to‘lqini.',
  },
  {
    time: '18:00',
    title: 'Yopilish oldi so‘nggi issiq chiqish',
    ovenTempC: 300,
    items: ['An’anaviy Obi Non', 'Go‘shtli Tandir Somsa'],
    note: 'Kunning oxirgi tandiri. Biz 19:00 da yopilamiz.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-tandir',
    title: 'Shomdagi olovli tandir',
    caption: 'Sopol tandir cho‘g‘i va ustaning non uzish lahzasi',
    details: '320°C sopol tandir · Kechki partiya tayyorgarligi',
    image: '/src/assets/images/hero_tandir_oven_1796734203775.jpg',
    imageAlt: 'Cho‘g‘lanib turgan tandir va yog‘och taxta ustidagi issiq o‘zbek nonlari',
    spanWide: true,
  },
  {
    id: 'gal-obi',
    title: 'Bug‘i chiqib turgan Obi Non',
    caption: 'Chekich naqshi va qovurilgan kunjut hidi',
    details: '12 daqiqa tandirda · Oliy navli un va achitqi',
    image: '/src/assets/images/dish_obi_non_1796734204691.jpg',
    imageAlt: 'Qora tosh ustida bug‘i ko‘tarilayotgan issiq obi non',
    recipeId: 'obi-non',
  },
  {
    id: 'gal-somsa',
    title: 'Tandir go‘shtli somsasi',
    caption: 'Qora sedana va shirador to‘g‘ralgan qo‘y go‘shti',
    details: '310°C cho‘g‘ · 22 daqiqalik pishirish',
    image: '/src/assets/images/dish_tandir_somsa_1796734204516.jpg',
    imageAlt: 'O‘rtasidan bo‘lingan issiq tandir somsa va qora sedana donalari',
    recipeId: 'tandir-somsa',
  },
  {
    id: 'gal-patir',
    title: 'Qo‘y yog‘li bayram patiri',
    caption: 'Qo‘lda chimchilangan hoshiya va sariyog‘ jilosi',
    details: '290°C harorat · Sut va sariyog‘li xamir',
    image: '/src/assets/images/dish_yog_patir_1796734204160.jpg',
    imageAlt: 'Yong‘oq taxtasi ustida tillarang hoshiyali patir non',
    recipeId: 'yog-patir',
  },
  {
    id: 'gal-qatlama',
    title: 'Spiralsimon qarsildoq qatlama',
    caption: 'Har bir qatlamda eritilgan sariyog‘ va dengiz tuzi',
    details: '220°C olov · Qat-qat yupqa xamir',
    image: '/src/assets/images/dish_qatlama_1796734203657.jpg',
    imageAlt: 'Sariyog‘ surilayotgan qarsildoq spiral qatlama',
    recipeId: 'qarsildoq-qatlama',
  },
  {
    id: 'gal-gijda',
    title: 'Jizzali gijda noni',
    caption: 'Baland qirrali qobig‘i va boy ta’mli xamiri',
    details: '330°C tandir · Qovurilgan jizza bilan',
    image: '/src/assets/images/dish_gijda_non_1796734206004.jpg',
    imageAlt: 'Tandir yonidagi tosh ustida bug‘lanayotgan jizzali gijda non',
    recipeId: 'jizzali-gijda-non',
  },
];
