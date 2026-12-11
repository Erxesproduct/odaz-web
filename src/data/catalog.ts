export type CategoryId =
  | 'all'
  | 'computers'
  | 'tablets'
  | 'monitors'
  | 'office-tech'
  | 'appliances'
  | 'accessories'
  | 'stationery';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  categoryId: Exclude<CategoryId, 'all'>;
  priceMnt: number;
  originalPriceMnt?: number;
  badge: string;
  imageUrl: string;
  galleryUrls: string[];
  shortDescription: string;
  specs: string[];
  inStock: boolean;
}

export const CATEGORIES: Category[] = [
  {
    id: 'all',
    name: 'Бүх бүтээгдэхүүн',
    description: 'ODAZ ELECTRONICS/Stationary-ийн бүх бараа бүтээгдэхүүн',
  },
  {
    id: 'computers',
    name: 'Компьютер & Нөүтбүүк',
    description: 'Acer, Dell, HP зөөврийн болон суурин компьютер',
  },
  {
    id: 'tablets',
    name: 'Таблет & iPad',
    description: 'Apple iPad Air, iPad 11th Gen болон Magic Keyboard',
  },
  {
    id: 'monitors',
    name: 'Дэлгэц & Монитор',
    description: 'ASUS TUF Gaming, Dell болон Acer өндөр нягтралтай дэлгэцүүд',
  },
  {
    id: 'office-tech',
    name: 'Оффис төхөөрөмж & Программ',
    description: 'Epson сканнер, DisplayPort кабель болон программын хангамж',
  },
  {
    id: 'appliances',
    name: 'Агааржуулагч & Цахилгаан бараа',
    description: 'Haier эйр кондишн болон ширээ, шалны сэнс',
  },
  {
    id: 'accessories',
    name: 'Гар утасны дагалдах хэрэгсэл',
    description: 'Hoco, REMAX хурдан цэнэглэгч болон Type-C хэрэгслүүд',
  },
  {
    id: 'stationery',
    name: 'Бичиг хэргийн бараа',
    description: 'Double A, Deli, M&G тодруулагч, туузан штрик, баллуур',
  },
];

export const PRODUCTS: Product[] = [
  {
    "id": "odaz-982178",
    "sku": "acer Aspire C24A-GRPL",
    "name": "Acer Aspire C24A-GRPL",
    "brand": "Acer",
    "categoryId": "computers",
    "priceMnt": 4620000,
    "badge": "Gaming / Pro",
    "imageUrl": "https://cdn.zochil.shop/f413557c-6caa-4b64-bd11-ac0ec11a3b06.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/f413557c-6caa-4b64-bd11-ac0ec11a3b06.webp"
    ],
    "shortDescription": "· ⚙️ Техникийн үндсэн үзүүлэлтүүд · • Процессор (CPU): Intel® Core™ 5 processor 120U (10 цөм, 12 урсгалтай, 5.00 GHz хүртэл хурдалдаг шинэ үеийн чип) эсвэл зарим хувилбарт Intel Core i5-13420H. · • Шуурхай санах ой (RAM): 16GB DDR4 (Олон программыг зэрэг гацалтгүй ажиллуулах хангалттай багтаамж). · • Хадгалах багтаамж (SSD): 512GB PCIe NVMe M.2 SSD (Асалт, үйлдэл маш хурдан). · • Дэлгэц: 23.8 инчийн Full HD (1920x1080) нягтралтай, IPS панелтай бөгөөд 120Hz өндөр даратамжтай (Дүрсний шилжилт, гүйлт маш зөөлөн). · • График карт (GPU): Intel® UHD Graphics (Shared). · • Камер: Онлайн хурал, хичээлд зориулсан 5MP өндөр нягтралтай вэбкамер болон микрофон суурилуулсан. · • Дагалдах хэрэгсэл: Хайрцаг дотроо утасгүй гар (Keyboard) болон утасгүй хулгана (Mouse) дагалдаж ирдэг. · • Өнгө: Цагаан (White)",
    "specs": [
      "⚙️ Техникийн үндсэн үзүүлэлтүүд",
      "Хадгалах багтаамж (SSD): 512GB PCIe NVMe M.2 SSD (Асалт, үйлдэл маш хурдан).",
      "График карт (GPU): Intel® UHD Graphics (Shared).",
      "Өнгө: Цагаан (White)"
    ],
    "inStock": true
  },
  {
    "id": "odaz-981892",
    "sku": "Acer Nitro V 15 i7",
    "name": "Acer Nitro V 15 Intel Core i7",
    "brand": "Acer",
    "categoryId": "computers",
    "priceMnt": 4620000,
    "badge": "Gaming / Pro",
    "imageUrl": "https://cdn.zochil.shop/01e5c8d0-47b7-4dc0-b83d-d67e6afc1b03.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/01e5c8d0-47b7-4dc0-b83d-d67e6afc1b03.png"
    ],
    "shortDescription": "· ⚙️ Техникийн үзүүлэлт (Нийтлэг хувилбар) · • Процессор (CPU): 13-р үеийн Intel Core i7-13620H (10 цөм, 16 урсгалтай, 4.90 ГГц хүртэл хурдална). · • Шуурхай санах ой (RAM): 16GB DDR5 эсвэл DDR4 (Сонголтоос хамаарна). · • Хадгалах багтаамж (SSD): 512GB PCIe Gen 4 NVMe M.2 SSD. · • График карт (GPU): NVIDIA GeForce RTX 4050 (6GB) · • Дэлгэц: 15.6 инчийн Full HD (1920x1080) IPS, 144Hz эсвэл 165Hz шинэчлэгдэх хурдтай (Маш жигд харагдацтай). · • Үйлдлийн систем: Windows 11 Home.",
    "specs": [
      "⚙️ Техникийн үзүүлэлт (Нийтлэг хувилбар)",
      "Шуурхай санах ой (RAM): 16GB DDR5 эсвэл DDR4 (Сонголтоос хамаарна).",
      "Хадгалах багтаамж (SSD): 512GB PCIe Gen 4 NVMe M.2 SSD.",
      "График карт (GPU): NVIDIA GeForce RTX 4050 (6GB)"
    ],
    "inStock": true
  },
  {
    "id": "odaz-981888",
    "sku": "AcerNitro",
    "name": "Acer Nitro V 15 Gaming",
    "brand": "Acer",
    "categoryId": "computers",
    "priceMnt": 4180000,
    "badge": "Gaming / Pro",
    "imageUrl": "https://cdn.zochil.shop/b43c4f32-9c0d-465f-90bf-f68211a8bce3.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/b43c4f32-9c0d-465f-90bf-f68211a8bce3.png"
    ],
    "shortDescription": "· ⚙️ Техникийн үндсэн үзүүлэлтүүд · • Процессор (CPU): Intel Core i5 (Ихэвчлэн 13-р үеийн i5-13420H эсвэл 14-р үеийн өндөр хүчин чадалтай, \"H\" цувралын процессор суурилуулагдсан байдаг). · • Шуурхай санах ой (RAM): 16GB DDR5 (Олон программ болон хүнд тоглоомыг гацалтгүй зэрэг ажиллуулах хангалттай багтаамж). · • Хадгалах багтаамж (SSD): 512GB PCIe NVMe M.2 SSD (Нэмэлт SSD хийх үүртэй). · • График карт (GPU): NVIDIA GeForce RTX 4050 (Тодорхой загвараасаа хамаарч өөр өөр байна). · • Дэлгэц: 15.6 инчийн Full HD (1920x1080) нягтралтай, 144Hz-ийн өндөр даратамжтай IPS дэлгэц (Тоглоом болон дүрс бичлэг маш жигд, зөөлөн харагдана). · • Үйлдлийн систем: Windows 11 Home. · • Өнгө: Хар (Shale Black).",
    "specs": [
      "⚙️ Техникийн үндсэн үзүүлэлтүүд",
      "Хадгалах багтаамж (SSD): 512GB PCIe NVMe M.2 SSD (Нэмэлт SSD хийх үүртэй).",
      "График карт (GPU): NVIDIA GeForce RTX 4050 (Тодорхой загвараасаа хамаарч өөр өөр байна).",
      "Үйлдлийн систем: Windows 11 Home."
    ],
    "inStock": true
  },
  {
    "id": "odaz-981845",
    "sku": "Dell i7 DC15250",
    "name": "Dell i7 DC15250",
    "brand": "Dell",
    "categoryId": "computers",
    "priceMnt": 3850000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/5d793401-b1de-4807-9db3-7a3058ac5cd5.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/5d793401-b1de-4807-9db3-7a3058ac5cd5.png"
    ],
    "shortDescription": "· ⚙️ Техникийн үзүүлэлтүүд · • Процессор (CPU): 13-р үеийн Intel Core i7-1355U (10 цөм, 12 урсгалтай, 5.00 GHz хүртэл хурдалдаг, эрчим хүчний хэмнэлттэй чип). · • Шуурхай санах ой (RAM): 16GB DDR5 (Маш хурдан ажиллагаатай, хэрэглэгч өөрөө цаашид нэмж шинэчлэх боломжтой 2 үүртэй). · • Хадгалах багтаамж (SSD): 512GB M.2 PCIe NVMe SSD. · • Дэлгэц: 15.6 инчийн Full HD (1920x1080) нягтралтай, 120Hz-ийн өндөр даратамжтай, гялбаагүй (Anti-Glare) WVA дэлгэц. · • График карт (GPU): Intel UHD Graphics. · • Үйлдлийн систем: Windows 11 Home. · • Жин: Багцаагаар 1.62 кг - 1.90 кг (Хэмжээнээсээ хамаарч авч явахад харьцангуй хөнгөн). · • Нэмэлт боломжууд:",
    "specs": [
      "⚙️ Техникийн үзүүлэлтүүд",
      "Хадгалах багтаамж (SSD): 512GB M.2 PCIe NVMe SSD.",
      "График карт (GPU): Intel UHD Graphics.",
      "Үйлдлийн систем: Windows 11 Home."
    ],
    "inStock": true
  },
  {
    "id": "odaz-981826",
    "sku": "eg3124TU",
    "name": "HP Pavilion 15-eg3124TU",
    "brand": "HP",
    "categoryId": "computers",
    "priceMnt": 3740000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/e5d736e3-6723-4c41-a85e-64f668199ab2.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/e5d736e3-6723-4c41-a85e-64f668199ab2.webp"
    ],
    "shortDescription": "· ⚙️ Техникийн үзүүлэлтүүд · • Процессор (CPU): Intel® Core™ i7-1355U (13-р үеийн, 10 цөм, 12 урсгалтай, Turbo Boost-оор 5.0 GHz хүртэл хурдална). Маш хүчирхэг тул хүнд програм, олон даалгаврыг зэрэг гүйцэтгэхэд гацахгүй. · • Шуурхай санах ой (RAM): 8 GB DDR4 (3200 MHz хурдтай, 2 x 4 GB сувагтай). · • Дотоод багтаамж (SSD): 512 GB PCIe® NVMe™ M.2 SSD (Маш өндөр хурдтай). · • График карт (GPU): Intel® Iris® Xᵉ Graphics. · • Дэлгэц: 15.6 инч, FHD нягтаршилтай (1920 x 1080), IPS харах өнцөг сайтай дэлгэц, гялбаагүй (Anti-glare), 250 nits тод байдал. · • Үйлдлийн систем: Windows 11 Home. · • Өнгө ба Жин: Цэнхэр өнгөтэй (Fog Blue), 1.74 кг жинтэй. · 💎 Pavilion цувралын давуу талууд болон портууд · • Аудио систем: Дэлхийд алдартай B&O (Bang & Olufsen) брэндийн хос спикертэй тул дууны маш цэвэр, чанартай дуугаралттай. · • Бүрэн ажиллагаат порт: Түүний USB Type-C® (10Gbps) порт нь зөвхөн дата дамжуулахаас гадна цэнэглэх (USB Power Delivery) болон дэлгэц холбохыг (DisplayPort™ 1.4) дэмждэг. · • Бусад портууд: 2x",
    "specs": [
      "⚙️ Техникийн үзүүлэлтүүд",
      "Шуурхай санах ой (RAM): 8 GB DDR4 (3200 MHz хурдтай, 2 x 4 GB сувагтай).",
      "Дотоод багтаамж (SSD): 512 GB PCIe® NVMe™ M.2 SSD (Маш өндөр хурдтай).",
      "График карт (GPU): Intel® Iris® Xᵉ Graphics."
    ],
    "inStock": true
  },
  {
    "id": "odaz-981883",
    "sku": "DC15250",
    "name": "Dell I5 DC15250",
    "brand": "Dell",
    "categoryId": "computers",
    "priceMnt": 3300000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/724d1002-bf7c-48b3-b87e-9bfac20363dc.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/724d1002-bf7c-48b3-b87e-9bfac20363dc.png"
    ],
    "shortDescription": "· ⚙️ Техникийн үзүүлэлтүүд · • Процессор (CPU): 13-р үеийн Intel Core i5-1334U (10 цөм, 12 урсгалтай, 4.60 GHz хүртэл хурдалдаг, эрчим хүчний маш өндөр хэмнэлттэй). · • Шуурхай санах ой (RAM): 8GB эсвэл 16GB (Борлуулагдаж буй дэлгүүрээс хамаарч өөр өөр ба цаашид 2 үүрээр дамжуулан нэмэх боломжтой). · • Хадгалах багтаамж (SSD): 512GB M.2 PCIe NVMe SSD. · • Дэлгэц: 15.6 инчийн Full HD (1920x1080) нягтралтай, 120Hz-ийн өндөр даратамжтай, гялбаагүй (Anti-Glare) WVA дэлгэц. · • График карт (GPU): Intel UHD Graphics. · • Үйлдлийн систем: Windows 11 Home. · • Жин: Багцаагаар 1.62 кг",
    "specs": [
      "⚙️ Техникийн үзүүлэлтүүд",
      "Хадгалах багтаамж (SSD): 512GB M.2 PCIe NVMe SSD.",
      "График карт (GPU): Intel UHD Graphics.",
      "Үйлдлийн систем: Windows 11 Home."
    ],
    "inStock": true
  },
  {
    "id": "odaz-981831",
    "sku": "af0037TU",
    "name": "HP Pavilion 16-af0037TU",
    "brand": "HP",
    "categoryId": "computers",
    "priceMnt": 3300000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/a42387d5-fc21-48ee-9b97-760fcbe414f6.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/a42387d5-fc21-48ee-9b97-760fcbe414f6.webp"
    ],
    "shortDescription": "· ⚙️ Техникийн үзүүлэлтүүд · • Процессор (CPU): Intel® Core™ Ultra 5 125U (12 цөм, 14 урсгалтай, AI тооцоолол хийх тусгай архитектуртай шинэ үеийн процессор). · • Шуурхай санах ой (RAM): 16 GB DDR5 (Өндөр хурдтай тул олон програм зэрэг ажиллуулахад маш найдвартай). · • Дотоод багтаамж (SSD): 512 GB PCIe® NVMe™ M.2 SSD. · • График карт (GPU): Intel® Graphics. · • Дэлгэц: 16.0 инч, WUXGA нягтаршилтай (1920 x 1200, IPS харах өнцөг сайтай дэлгэц, Anti-glare гялбаагүй хамгаалалттай). Жирийн дэлгэцүүдээс босоо тэнхлэгтээ арай өндөр (16:10 харьцаатай) тул текст болон хүснэгттэй ажиллахад илүү их мэдээлэл харагдана. · • Үйлдлийн систем: Windows 11 Home. · • Өнгө: Мөнгөлөг (Natural Silver). · 🔌 Давуу тал болон портууд · • Бүрэн ажиллагаат портууд: 2x USB Type-C® (10Gbps, USB Power Delivery цэнэглэлт болон DisplayPort 1.4 дэлгэц гаралтыг дэмжинэ). · • Бусад портууд: 2x USB Type-A, 1x HDMI 2.1 (зурагт, проектор холбох), чихэвчний оролт. · • Дэлгэцийн дээд талд микрофоны шуугиан дарагчтай FHD чанартай нүүрний камер",
    "specs": [
      "⚙️ Техникийн үзүүлэлтүүд",
      "Дотоод багтаамж (SSD): 512 GB PCIe® NVMe™ M.2 SSD.",
      "График карт (GPU): Intel® Graphics.",
      "Үйлдлийн систем: Windows 11 Home."
    ],
    "inStock": true
  },
  {
    "id": "odaz-981875",
    "sku": "AG14-72P-50TN",
    "name": "Acer Aspire Go 14 AG14-72P-50TN",
    "brand": "Acer",
    "categoryId": "computers",
    "priceMnt": 3080000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/37882b57-d908-4e33-8fcd-18afffe57b08.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/37882b57-d908-4e33-8fcd-18afffe57b08.jpg"
    ],
    "shortDescription": "· ⚙️ Техникийн үзүүлэлтүүд · • Процессор (CPU): Intel® Core™ 5 processor 120U (10 цөм, 12 урсгалтай, 12M Cache, 5.00 GHz хүртэл хурдална). · • Шуурхай санах ой (RAM): 16GB DDR4 (Шаардлагатай бол 32GB хүртэл нэмэх боломжтой хоёр үүртэй). · • Хадгалах багтаамж (SSD): 512GB PCIe Gen4 NVMe M.2 SSD. · • Дэлгэц: 14 инчийн WUXGA (1920 x 1200) нягтралтай IPS, 16:10 харьцаатай, гялбаагүй Acer ComfyView дэлгэц. · • График карт (GPU): Intel® UHD Graphics (Shared). · • Үйлдлийн систем: Windows 11 Home 64-bit. · • Камер: Хурал, онлайн хичээлд зориулсан дүрсний шуугиан бууруулах технологитой FHD TNR камер. · • Жин ба Өнгө: 1.4 кг орчим хөнгөн, Мөнгөлөг (Pure Silver ·",
    "specs": [
      "⚙️ Техникийн үзүүлэлтүүд",
      "Хадгалах багтаамж (SSD): 512GB PCIe Gen4 NVMe M.2 SSD.",
      "График карт (GPU): Intel® UHD Graphics (Shared).",
      "Үйлдлийн систем: Windows 11 Home 64-bit."
    ],
    "inStock": true
  },
  {
    "id": "odaz-636428",
    "sku": "ODZ-636428",
    "name": "DELL Optiplex 7020MT",
    "brand": "Dell",
    "categoryId": "computers",
    "priceMnt": 3000000,
    "originalPriceMnt": 3300000,
    "badge": "Хямдрал",
    "imageUrl": "https://cdn.zochil.shop/1e36dc7e-c89b-407d-95b5-9fc26c658a4e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1e36dc7e-c89b-407d-95b5-9fc26c658a4e.jpg"
    ],
    "shortDescription": "DELL Optiplex 7020MT · Processer i7-14700T · OS Windows 11 · Memory 8Gb ddr5 · Graphics Intel Ires Xe Graphics · Storage 512Gb M.2 ·",
    "specs": [
      "DELL Optiplex 7020MT",
      "Processer i7-14700T",
      "OS Windows 11",
      "Memory 8Gb ddr5"
    ],
    "inStock": true
  },
  {
    "id": "odaz-981843",
    "sku": "A15-51P-53SA",
    "name": "Acer Aspire 15 A15-51P-53SA",
    "brand": "Acer",
    "categoryId": "computers",
    "priceMnt": 2860000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/5e3ebdb8-b73f-4968-9c5a-915e90da29f8.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/5e3ebdb8-b73f-4968-9c5a-915e90da29f8.webp"
    ],
    "shortDescription": "· Үндсэн үзүүлэлтүүд (Specifications) · • Процессор: Intel Core 5 120U (10 цөм, 12 урсгалтай, Raptor Lake Refresh буюу 14-р үеийн шинэ архитектур). · • Шуурхай санах ой (RAM): 8GB LPDDR5 (Эх хавтан дээрээ шууд гагнагдсан тул дараа нь нэмэх боломжгүй). · • Багтаамж: 512GB PCIe Gen4 NVMe SSD (Маш хурдан ажиллагаатай, сольж томруулах боломжтой). · • Дэлгэц: 15.6 инч Full HD (1920x1080), IPS технологийн гялбаагүй (Matte) дэлгэц. · • График карт: Intel Graphics (Оффисын ажил, вэб хөтлөх, видео үзэх болон хөнгөн тоглоом тоглоход тохиромжтой). · • Үйлдлийн систем: Windows 11 Home. · Дизайн ба Нэмэлт боломжууд · • Өнгө ба Материал: Ган саарал (Steel Grey) өнгөтэй. Дээд таг нь хөнгөн цагаан, их бие нь пластик материалаар хийгдсэн. · • Гар (Keyboard): Тоон товчлуурын хэсэгтэй (Full-sized Number Pad) бөгөөд цагаан өнгийн гэрэлтүүлэгтэй (Backlit) тул харанхуйд ажиллахад хялбар. · • Холболтууд (Ports): · • 1x Thunderbolt 4 / USB Type-C порт · • 2x USB 3.2 Type-A порт · • 1x HDMI 2.1 порт · • Аудио Жак (3.5мм) · • Утасгүй",
    "specs": [
      "Үндсэн үзүүлэлтүүд (Specifications)",
      "Багтаамж: 512GB PCIe Gen4 NVMe SSD (Маш хурдан ажиллагаатай, сольж томруулах боломжтой).",
      "Дэлгэц: 15.6 инч Full HD (1920x1080), IPS технологийн гялбаагүй (Matte) дэлгэц.",
      "Үйлдлийн систем: Windows 11 Home."
    ],
    "inStock": true
  },
  {
    "id": "odaz-981823",
    "sku": "fd0323TU",
    "name": "HP Laptop 15-fd0323TU",
    "brand": "HP",
    "categoryId": "computers",
    "priceMnt": 2750000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/0e415f82-5e88-414f-89cd-03b0591749fa.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/0e415f82-5e88-414f-89cd-03b0591749fa.webp"
    ],
    "shortDescription": "· ⚙️ Техникийн үзүүлэлтүүд · • Процессор (CPU): Intel® Core™ i5-1334U (13-р үеийн, 10 цөм, 12 урсгалтай, Turbo Boost-оор 4.6 GHz хүртэл хурдална). · • Шуурхай санах ой (RAM): 8 GB DDR4 (3200 MHz хурдтай, 1x8GB). · • Дотоод багтаамж (SSD): 512 GB PCIe® NVMe™ M.2 SSD. · • График карт (GPU): Intel® Iris® Xᵉ Graphics. · • Дэлгэц: 15.6 инч, FHD нягтаршилтай (1920 x 1080), гялбаагүй (Anti-glare), 250 nits тод байдал. · • Үйлдлийн систем: Windows 11 Home. · • Өнгө ба Жин: Мөнгөлөг (Natural silver), 1.59 кг жинтэй. · 🔌 Холболтын портууд болон бусад давуу талууд · • 1x USB Type-C® (Зөвхөн өгөгдөл дамжуулна, цэнэглэх болон дэлгэц холбохыг дэмжихгүй). · • 2x USB Type-A, 1x HDMI 1.4b, чихэвчний оролттой. · • Wi-Fi 6 болон Bluetooth® 5.3 утасгүй холболт. · • Ардаа гэрэлтүүлэгтэй (Backlit), баруун талдаа тооны товчлууртай бүтэн гар. · • Нүүрний камер (720p HD) болон хос спикер.",
    "specs": [
      "⚙️ Техникийн үзүүлэлтүүд",
      "Шуурхай санах ой (RAM): 8 GB DDR4 (3200 MHz хурдтай, 1x8GB).",
      "Дотоод багтаамж (SSD): 512 GB PCIe® NVMe™ M.2 SSD.",
      "График карт (GPU): Intel® Iris® Xᵉ Graphics."
    ],
    "inStock": true
  },
  {
    "id": "odaz-1004446",
    "sku": "195949267390",
    "name": "Apple iPad Air 13-inch (2024) M2-chip Wi-Fi + Cellular 256GB Blue MV6W3 ( Таблет )",
    "brand": "Apple",
    "categoryId": "tablets",
    "priceMnt": 4200000,
    "badge": "Apple",
    "imageUrl": "https://cdn.zochil.shop/ebc2a413-3c4d-448f-b826-21e3ad8ce10d.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/ebc2a413-3c4d-448f-b826-21e3ad8ce10d.webp"
    ],
    "shortDescription": "Apple iPad Air 13-inch (2024) M2-chip Wi-Fi + Cellular 256GB Blue MV6W3 ( Таблет ) ·",
    "specs": [
      "Apple iPad Air 13-inch (2024) M2-chip Wi-Fi + Cellular 256GB Blue MV6W3 ( Таблет )"
    ],
    "inStock": true
  },
  {
    "id": "odaz-1004450",
    "sku": "195950146837",
    "name": "Apple iPad (11th Gen) 11-inch A16-chip Wi-Fi + Cellular 512GB Blue MD7Q4 ( Таблет )",
    "brand": "Apple",
    "categoryId": "tablets",
    "priceMnt": 3600000,
    "badge": "Apple",
    "imageUrl": "https://cdn.zochil.shop/65fd426e-6d76-415e-91ed-67d6489e308a.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/65fd426e-6d76-415e-91ed-67d6489e308a.webp"
    ],
    "shortDescription": "Apple iPad (11th Gen) 11-inch A16-chip Wi-Fi + Cellular 512GB Blue MD7Q4 ( Таблет ) ·",
    "specs": [
      "Apple iPad (11th Gen) 11-inch A16-chip Wi-Fi + Cellular 512GB Blue MD7Q4 ( Таблет )"
    ],
    "inStock": true
  },
  {
    "id": "odaz-1004452",
    "sku": "194252432938",
    "name": "iPad Air Magic Keyboard 13 inch Black",
    "brand": "Apple",
    "categoryId": "tablets",
    "priceMnt": 1700000,
    "badge": "Apple",
    "imageUrl": "https://cdn.zochil.shop/2ab59d4f-89ca-4333-8e69-1a914b66cc77.webp",
    "galleryUrls": [
      "https://cdn.zochil.shop/2ab59d4f-89ca-4333-8e69-1a914b66cc77.webp"
    ],
    "shortDescription": "iPad Air Magic Keyboard 13 inch Black ·",
    "specs": [
      "iPad Air Magic Keyboard 13 inch Black"
    ],
    "inStock": true
  },
  {
    "id": "odaz-896210",
    "sku": "ODZ-896210",
    "name": "ASUS TUF Gaming VG259QMRL5A 310Hz",
    "brand": "ASUS",
    "categoryId": "monitors",
    "priceMnt": 770000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/2bb99720-fcca-471e-9298-3dca2ada7a4d.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/2bb99720-fcca-471e-9298-3dca2ada7a4d.png"
    ],
    "shortDescription": "· ⚙️ Техникийн үндсэн үзүүлэлтүүд · • Дэлгэцийн хэмжээ: 24.5 инч (16:9 харьцаатай, хавтгай) · • Панелийн төрөл: Fast IPS (Өнгөний гаралт маш тод, харах өнцөг өргөн 178°) · • Нягтрал: Full HD (1920 x 1080) · • Шинэчлэгдэх хурд (Refresh Rate): Хамгийн дээд тал нь 310Hz (Overclock) · • Хариу үйлдлийн хугацаа (Response Time): 1ms GTG (Хамгийн багадаа 0.3ms хүрдэг тул дүрсний ард сүүдэр үлдэхгүй) · • Гэрэлтүүлэг ба HDR: 400 cd/m², VESA DisplayHDR 400 сертификаттай · • Синхрончлолын технологиуд: NVIDIA G-SYNC Compatible, AMD FreeSync Premium (Дүрс талстрахаас хамгаална) · • Холболтын портууд: 1 x DisplayPort 1.4, 2 x HDMI 2.0, Чихэвчний оролт · • Чанга яригч: Суурилуулсан 2W x 2 стерео спикертэй",
    "specs": [
      "⚙️ Техникийн үндсэн үзүүлэлтүүд",
      "Дэлгэцийн хэмжээ: 24.5 инч (16:9 харьцаатай, хавтгай)",
      "Панелийн төрөл: Fast IPS (Өнгөний гаралт маш тод, харах өнцөг өргөн 178°)",
      "Нягтрал: Full HD (1920 x 1080)"
    ],
    "inStock": true
  },
  {
    "id": "odaz-636440",
    "sku": "ODZ-636440",
    "name": "DELL 27 E2722h",
    "brand": "Dell",
    "categoryId": "monitors",
    "priceMnt": 715000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/3cafd4e1-498e-42ce-a324-30f17ee25b03.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3cafd4e1-498e-42ce-a324-30f17ee25b03.jpg"
    ],
    "shortDescription": "Monitor | IPS, Full HD, 1x DP, 1x VGA",
    "specs": [
      "Monitor | IPS, Full HD, 1x DP, 1x VGA"
    ],
    "inStock": true
  },
  {
    "id": "odaz-636443",
    "sku": "ODZ-636443",
    "name": "Acer V227Q",
    "brand": "Acer",
    "categoryId": "monitors",
    "priceMnt": 500000,
    "originalPriceMnt": 550000,
    "badge": "Хямдрал",
    "imageUrl": "https://cdn.zochil.shop/32ba4f3e-d5bf-47ac-b0fb-be4b6c89168c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/32ba4f3e-d5bf-47ac-b0fb-be4b6c89168c.jpg"
    ],
    "shortDescription": "Monitor 21.5-in Full HD (1920x1080)IPS monitor ( Display port, HDMI&VGA)",
    "specs": [
      "Monitor 21.5-in Full HD (1920x1080)IPS monitor ( Display port, HDMI&VGA)"
    ],
    "inStock": true
  },
  {
    "id": "odaz-636441",
    "sku": "ODZ-636441",
    "name": "DELL 23.8 E2422H",
    "brand": "Dell",
    "categoryId": "monitors",
    "priceMnt": 500000,
    "originalPriceMnt": 550000,
    "badge": "Хямдрал",
    "imageUrl": "https://cdn.zochil.shop/4bca8ac7-dae9-4704-93eb-fff51a0790a1.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4bca8ac7-dae9-4704-93eb-fff51a0790a1.jpg"
    ],
    "shortDescription": "Monitor 23.8-in VGA 1920x1080 60Hz",
    "specs": [
      "Monitor 23.8-in VGA 1920x1080 60Hz"
    ],
    "inStock": true
  },
  {
    "id": "odaz-636444",
    "sku": "ODZ-636444",
    "name": "DELL E2216H",
    "brand": "Dell",
    "categoryId": "monitors",
    "priceMnt": 440000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/7773cd8c-01b3-4159-a6e9-023193be93f8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7773cd8c-01b3-4159-a6e9-023193be93f8.jpg"
    ],
    "shortDescription": "Monitor 21.5 VGA 1920x1080 Resolution @60Hz",
    "specs": [
      "Monitor 21.5 VGA 1920x1080 Resolution @60Hz"
    ],
    "inStock": true
  },
  {
    "id": "odaz-712648",
    "sku": "Eoson 530ii",
    "name": "Сканнер Epson 530ii",
    "brand": "Epson",
    "categoryId": "office-tech",
    "priceMnt": 1320000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/1c6b804e-0d8f-4b29-ae42-f22a471b825f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1c6b804e-0d8f-4b29-ae42-f22a471b825f.jpg"
    ],
    "shortDescription": "• Автомат баримт тэжээгч (ADF) – олон хуудсыг дараалан автоматаар уншина. · • Өндөр хурдтай хоёр талт (duplex) скан хийх чадвартай. · • Өнгөт болон хар цагаан скан хийх боломжтой. · • PDF, JPEG гэх мэт олон төрлийн файл хэлбэрээр хадгална. · • USB эсвэл холбогдоно.",
    "specs": [
      "Автомат баримт тэжээгч (ADF) – олон хуудсыг дараалан автоматаар уншина.",
      "Өндөр хурдтай хоёр талт (duplex) скан хийх чадвартай.",
      "Өнгөт болон хар цагаан скан хийх боломжтой.",
      "PDF, JPEG гэх мэт олон төрлийн файл хэлбэрээр хадгална."
    ],
    "inStock": true
  },
  {
    "id": "odaz-719453",
    "sku": "ODZ-719453",
    "name": "Программ",
    "brand": "ODAZ",
    "categoryId": "office-tech",
    "priceMnt": 44000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/b69b76d0-ad18-487f-a772-3a2070349b6e.png",
    "galleryUrls": [
      "https://cdn.zochil.shop/b69b76d0-ad18-487f-a772-3a2070349b6e.png"
    ],
    "shortDescription": "Kaspersky Plus онлайн лиценз 5 хэрэглэгч / 1жил",
    "specs": [
      "Kaspersky Plus онлайн лиценз 5 хэрэглэгч / 1жил"
    ],
    "inStock": true
  },
  {
    "id": "odaz-646394",
    "sku": "0010010013467",
    "name": "Displayport 5м кабель",
    "brand": "ODAZ",
    "categoryId": "office-tech",
    "priceMnt": 25000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/649345d5-2414-4b95-bc7e-4663e0e0d6d9.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/649345d5-2414-4b95-bc7e-4663e0e0d6d9.jpg"
    ],
    "shortDescription": "Displayport 5м кабель — оффисын тоног төхөөрөмж, кабель болон программын хангамж.",
    "specs": [
      "Брэнд: ODAZ",
      "ОДАЗ Компьютерс — B1 давхар бэлэн",
      "eBarimt НӨАТ-ын баримттай"
    ],
    "inStock": true
  },
  {
    "id": "odaz-646392",
    "sku": "0010010013466",
    "name": "Displayport 3м кабель",
    "brand": "ODAZ",
    "categoryId": "office-tech",
    "priceMnt": 20000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/de67f2b6-f0dc-4c47-9b72-851487884457.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/de67f2b6-f0dc-4c47-9b72-851487884457.jpg"
    ],
    "shortDescription": "Displayport 3м кабель — оффисын тоног төхөөрөмж, кабель болон программын хангамж.",
    "specs": [
      "Брэнд: ODAZ",
      "ОДАЗ Компьютерс — B1 давхар бэлэн",
      "eBarimt НӨАТ-ын баримттай"
    ],
    "inStock": true
  },
  {
    "id": "odaz-646391",
    "sku": "0010010012025",
    "name": "Displayport 1.5м кабель",
    "brand": "ODAZ",
    "categoryId": "office-tech",
    "priceMnt": 12000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/eb34633c-1850-4448-9568-ddd42a19cd39.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/eb34633c-1850-4448-9568-ddd42a19cd39.jpg"
    ],
    "shortDescription": "Displayport 1.5м кабель — оффисын тоног төхөөрөмж, кабель болон программын хангамж.",
    "specs": [
      "Брэнд: ODAZ",
      "ОДАЗ Компьютерс — B1 давхар бэлэн",
      "eBarimt НӨАТ-ын баримттай"
    ],
    "inStock": true
  },
  {
    "id": "odaz-697655",
    "sku": "HAIER  KFR-72LW/A2KDB8U1",
    "name": "Air Conditions",
    "brand": "ODAZ",
    "categoryId": "appliances",
    "priceMnt": 3300000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/27a0e000-ae5e-406b-bb96-626c967f7770.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/27a0e000-ae5e-406b-bb96-626c967f7770.jpg"
    ],
    "shortDescription": "• Загвар: KFR-72LW/A2KDB8U1 · • Цахилгаан хүчдэл: 220V ~ 50Hz · • Эрчим хүчний ангилал: 1-р зэрэг (хамгийн өндөр үр ашигтай) · • SEER (хөргөлтийн улирлын үр ашиг): 5.37 · • APF (жилийн эрчим хүчний үр ашиг): 4.51 · • Хөргөлтийн хүчин чадал: 7320 W (≈ 2.08 тонн) · • Халаалтын хүчин чадал: 9950 W · • Цахилгаан хэрэглээ: · • Хөргөлт: 850 кВт·цаг/жил · • Халаалт: 700 кВт·цаг/жил",
    "specs": [
      "Загвар: KFR-72LW/A2KDB8U1",
      "Цахилгаан хүчдэл: 220V ~ 50Hz",
      "Эрчим хүчний ангилал: 1-р зэрэг (хамгийн өндөр үр ашигтай)",
      "SEER (хөргөлтийн улирлын үр ашиг): 5.37"
    ],
    "inStock": true
  },
  {
    "id": "odaz-666263",
    "sku": "ODZ-666263",
    "name": "Air condition HAIER KFR-72G",
    "brand": "Haier",
    "categoryId": "appliances",
    "priceMnt": 2640000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/21c5ef8c-c3fb-47e0-ab7e-eb33e4c45583.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/21c5ef8c-c3fb-47e0-ab7e-eb33e4c45583.jpg"
    ],
    "shortDescription": "Агаар хергегч 72мкв · Хананд елгох зориулалттай · Загвар: KFR-72G/MEA83U1 (дотоод техоеремж) · • Хослогддог загвар: KFR-72W/1883 (гадаад техеромж) · • Бурэн ком загвар: KFR-72GW/18МЕA83U1 · • Хергегч бодис (Refrigerant): R32 · • Цэвэр жин: 12,5 кг · • Онцлог: \"Фторгуй хувьсах давтамжтай\" (inverter, · onvironment-friendly) · •: Форео цевэрлах функцтэй",
    "specs": [
      "Агаар хергегч 72мкв",
      "Хананд елгох зориулалттай",
      "Загвар: KFR-72G/MEA83U1 (дотоод техоеремж)",
      "Хослогддог загвар: KFR-72W/1883 (гадаад техеромж)"
    ],
    "inStock": true
  },
  {
    "id": "odaz-666264",
    "sku": "ODZ-666264",
    "name": "Air condition HAIER KFR-50G",
    "brand": "Haier",
    "categoryId": "appliances",
    "priceMnt": 2310000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/148d62e6-11f2-42b4-ad4d-986b1de42ca1.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/148d62e6-11f2-42b4-ad4d-986b1de42ca1.jpg"
    ],
    "shortDescription": "• Дотоод загварын дугавр: KFR-50LW/02XDD83 · • Гадна загварын дугвар: KFR-50L/XDD83 · • Хоргелтийн кучин чадал: · • Нарласви кучин чадал: 6170 вт · • Хамжазний курж»: 1000-6400 Вт · • Дулааны жучин надал: · • Нарласан кучии чадал: 7270 Вт · • Хамаазний журэх: 2400-8800 Вг · • Цакилгаан хараглах: • Хоргели: 1630 Вт · • Халаалт: 2100 Вт (РТС халаалттай) · • Дуу чиманий тувшин: 33 / 30 / 45 дб (дотоод техеоромж) · • Харгеги бодис: 832 (галыг анхадруулах тамдэгтэй - · шатамкай) · • Нийт жик: 32 кг",
    "specs": [
      "Дотоод загварын дугавр: KFR-50LW/02XDD83",
      "Гадна загварын дугвар: KFR-50L/XDD83",
      "Хоргелтийн кучин чадал:",
      "Нарласви кучин чадал: 6170 вт"
    ],
    "inStock": true
  },
  {
    "id": "odaz-666289",
    "sku": "ODZ-666289",
    "name": "Сэнс Fan (FE45-Т3B)",
    "brand": "Odor",
    "categoryId": "appliances",
    "priceMnt": 180000,
    "originalPriceMnt": 198000,
    "badge": "Хямдрал",
    "imageUrl": "https://cdn.zochil.shop/9d1f246c-8b51-4259-83f7-8ff9a8bb4b98.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9d1f246c-8b51-4259-83f7-8ff9a8bb4b98.jpg"
    ],
    "shortDescription": "•Ширезний сэнс · Odor FE45-Т3B, 18 инч · • Цахилгаан хучдэл ба · давтамж: 220 вольт ~ 50 герц · • Цахилгаан зарцуулалт (хуч · чадал): 135 ватт",
    "specs": [
      "Ширезний сэнс",
      "Odor FE45-Т3B, 18 инч",
      "Цахилгаан хучдэл ба",
      "давтамж: 220 вольт ~ 50 герц"
    ],
    "inStock": true
  },
  {
    "id": "odaz-666285",
    "sku": "ODZ-666285",
    "name": "Сэнс Fan #1",
    "brand": "Odor",
    "categoryId": "appliances",
    "priceMnt": 140000,
    "originalPriceMnt": 154000,
    "badge": "Хямдрал",
    "imageUrl": "https://cdn.zochil.shop/9fb46bc5-dd51-4d0c-8af9-f6d58edb24a7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9fb46bc5-dd51-4d0c-8af9-f6d58edb24a7.jpg"
    ],
    "shortDescription": "• Хананы сэнс · Odor FW 40-CIY · • Алсын удирдлагатай · • з тохиргоотой · • 12 цагийн тохиргоо · • Цахилгаан жучдал ба давтамж: · 220 вольт - 50 герц · • Цахилгаан зарцуулалт (жуч",
    "specs": [
      "Хананы сэнс",
      "Odor FW 40-CIY",
      "Алсын удирдлагатай",
      "з тохиргоотой"
    ],
    "inStock": true
  },
  {
    "id": "odaz-666283",
    "sku": "ODZ-666283",
    "name": "Сэнс Fan #2",
    "brand": "Odor",
    "categoryId": "appliances",
    "priceMnt": 140000,
    "originalPriceMnt": 154000,
    "badge": "Хямдрал",
    "imageUrl": "https://cdn.zochil.shop/0518fa79-497e-4651-af68-4657434b2f31.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/0518fa79-497e-4651-af68-4657434b2f31.jpg"
    ],
    "shortDescription": "• Босоо сэнс · Odor FS40-CITY · • Алсын удирдлагатай · • 3 тохиргоотой · • 12 цагийн тохиргоо · • Цахилгаан хучдэл ба давтамж: · 220 вольт - 50 герц · • Цахилгаан зарцуулалт",
    "specs": [
      "Босоо сэнс",
      "Odor FS40-CITY",
      "Алсын удирдлагатай",
      "3 тохиргоотой"
    ],
    "inStock": true
  },
  {
    "id": "odaz-634276",
    "sku": "6942007644402",
    "name": "Hoco 30W хурдан цэнэглэгч",
    "brand": "Hoco",
    "categoryId": "accessories",
    "priceMnt": 25000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/feacb83f-4d33-4559-a94c-6e305a5a542f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/feacb83f-4d33-4559-a94c-6e305a5a542f.jpg"
    ],
    "shortDescription": "загвар: N63 · • Гаралт: 30W (PD 30W + QC 3.0 хурдан цэнэглэл) · • Оролт: USB + Type-C (2 оролттой) · • Багцад багтсан: · • 1м урттай Type-C to Type-C кабель · • Өнгөний сонголт: Цагаан болон Хар · • Залгагчны төрөл: EU залгуур · • Онцлогууд: · • Давхар оролттой, олон төрлийн төхөөрөмж цэнэглэх боломжтой · • PD (Power Delivery) болон QC 3.0 хурдан цэнэглэл · • Аюулгүйн баталгаажсан 6 сарын баталгаатай · • Брэнд: Hoco",
    "specs": [
      "загвар: N63",
      "Гаралт: 30W (PD 30W + QC 3.0 хурдан цэнэглэл)",
      "Оролт: USB + Type-C (2 оролттой)",
      "Багцад багтсан:"
    ],
    "inStock": true
  },
  {
    "id": "odaz-634313",
    "sku": "6954851215547",
    "name": "REMAX type-c цэнэглэгч",
    "brand": "REMAX",
    "categoryId": "accessories",
    "priceMnt": 9000,
    "badge": "Бэлэн",
    "imageUrl": "https://cdn.zochil.shop/e445e857-67e0-409b-8f04-dc7f69d253eb.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e445e857-67e0-409b-8f04-dc7f69d253eb.jpg"
    ],
    "shortDescription": "Хурдан цэнэглэх: Энэ нь тохирох төхөөрөмжүүдийг хурдан цэнэглэх боломжийг олгодог 30W Power Delivery (PD) хурдан цэнэглэхийг дэмждэг. · Type-C холбогч: Кабелийн хоёр төгсгөлд Type-C холбогчтой тул энэ портыг ашигладаг орчин үеийн төхөөрөмжүүдэд тохиромжтой. · Урт: Энэ нь 2 метрийн урттай бөгөөд гэртээ, оффис эсвэл явж байхдаа ашиглахад уян хатан байдал, тав тухыг санал болгодог. · Материал: Кабель нь TPE материалаар хийгдсэн бөгөөд зөөлөн мэдрэгчтэй, удаан эдэлгээтэй байдаг. · Өгөгдөл дамжуулах: Энэ нь секундэд 480 мегабит хурдтай өгөгдөл дамжуулахыг дэмждэг. · Дизайн: Сав баглаа боодол нь Хонг Конгод зохион бүтээгдсэн, Хятадад үйлдвэрлэгдсэн болохыг харуулж байна",
    "specs": [
      "Өгөгдөл дамжуулах: Энэ нь секундэд 480 мегабит хурдтай өгөгдөл дамжуулахыг дэмждэг."
    ],
    "inStock": true
  },
  {
    "id": "odaz-664995",
    "sku": "6942233650390",
    "name": "Тодруулагч Deli SK628 6өнгө ком",
    "brand": "Deli",
    "categoryId": "stationery",
    "priceMnt": 7500,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/43ff5618-b211-4d4a-ba78-2847939ead05.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/43ff5618-b211-4d4a-ba78-2847939ead05.jpg"
    ],
    "shortDescription": "Тодруулагч Deli SK628 6өнгө ком",
    "specs": [
      "Тодруулагч Deli SK628 6өнгө ком"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664985",
    "sku": "6924934292659",
    "name": "Тодруулагч 4өнгө Q-1309A",
    "brand": "ODAZ",
    "categoryId": "stationery",
    "priceMnt": 4500,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/f527b606-8c87-41b6-949e-e4762dd20c62.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f527b606-8c87-41b6-949e-e4762dd20c62.jpg"
    ],
    "shortDescription": "Тодруулагч 4өнгө Q-1309A",
    "specs": [
      "Тодруулагч 4өнгө Q-1309A"
    ],
    "inStock": true
  },
  {
    "id": "odaz-665016",
    "sku": "6933631526318",
    "name": "Туузан штрих M&G ACT56001",
    "brand": "M&G",
    "categoryId": "stationery",
    "priceMnt": 4000,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/b986a250-5dfd-4842-8703-5553c0b13675.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b986a250-5dfd-4842-8703-5553c0b13675.jpg"
    ],
    "shortDescription": "Туузан штрих M&G ACT56001 запастай",
    "specs": [
      "Туузан штрих M&G ACT56001 запастай"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664970",
    "sku": "6972148291050",
    "name": "Тодруулагч 966-6",
    "brand": "ODAZ",
    "categoryId": "stationery",
    "priceMnt": 4000,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/22231adb-2527-402b-ae03-3aee22029907.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/22231adb-2527-402b-ae03-3aee22029907.jpg"
    ],
    "shortDescription": "Тодруулагч 966-6",
    "specs": [
      "Тодруулагч 966-6"
    ],
    "inStock": true
  },
  {
    "id": "odaz-665015",
    "sku": "6933631585964",
    "name": "Туузан штрих M&G ACT52371",
    "brand": "M&G",
    "categoryId": "stationery",
    "priceMnt": 3000,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/dabe5ae4-723a-4c79-b3a3-ae887a30d750.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/dabe5ae4-723a-4c79-b3a3-ae887a30d750.jpg"
    ],
    "shortDescription": "Туузан штрих M&G ACT52371",
    "specs": [
      "Туузан штрих M&G ACT52371"
    ],
    "inStock": true
  },
  {
    "id": "odaz-665006",
    "sku": "6947503732356",
    "name": "Тодруулагч M&G FHM22501 6өнгө",
    "brand": "M&G",
    "categoryId": "stationery",
    "priceMnt": 3000,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/9bad71d8-8c49-4340-8458-2b4760ed1b56.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9bad71d8-8c49-4340-8458-2b4760ed1b56.jpg"
    ],
    "shortDescription": "Тодруулагч M&G FHM22501 6өнгө",
    "specs": [
      "Тодруулагч M&G FHM22501 6өнгө"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664942",
    "sku": "6959023915164",
    "name": "Баллуур E2378A",
    "brand": "ODAZ",
    "categoryId": "stationery",
    "priceMnt": 3000,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/f5151dae-819b-4730-a128-609ad032d544.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f5151dae-819b-4730-a128-609ad032d544.jpg"
    ],
    "shortDescription": "Баллуур E2378A",
    "specs": [
      "Баллуур E2378A"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664940",
    "sku": "6973511068156",
    "name": "Балуур 3212",
    "brand": "ODAZ",
    "categoryId": "stationery",
    "priceMnt": 2700,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/9f343213-e75c-4c74-9691-a4d390989b3c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9f343213-e75c-4c74-9691-a4d390989b3c.jpg"
    ],
    "shortDescription": "Балуур 3212",
    "specs": [
      "Балуур 3212"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664938",
    "sku": "6973511066282",
    "name": "Баллуур 3089",
    "brand": "ODAZ",
    "categoryId": "stationery",
    "priceMnt": 2700,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/fba12b0c-ca91-4126-baaa-9055f9337a8c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/fba12b0c-ca91-4126-baaa-9055f9337a8c.jpg"
    ],
    "shortDescription": "Баллуур 3089",
    "specs": [
      "Баллуур 3089"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664937",
    "sku": "6959023914648",
    "name": "Баллуур MY009",
    "brand": "ODAZ",
    "categoryId": "stationery",
    "priceMnt": 2700,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/bd45a6a8-846f-4352-b4c6-e6a9d36b7070.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/bd45a6a8-846f-4352-b4c6-e6a9d36b7070.jpg"
    ],
    "shortDescription": "Баллуур MY009 запастай",
    "specs": [
      "Баллуур MY009 запастай"
    ],
    "inStock": true
  },
  {
    "id": "odaz-665021",
    "sku": "6942109587829",
    "name": "Туузан штрих M&G ACT75771",
    "brand": "M&G",
    "categoryId": "stationery",
    "priceMnt": 2500,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/3d9d5f83-9c05-4e1f-987d-fb8f8db2daa4.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3d9d5f83-9c05-4e1f-987d-fb8f8db2daa4.jpg"
    ],
    "shortDescription": "Туузан штрих M&G ACT75771",
    "specs": [
      "Туузан штрих M&G ACT75771"
    ],
    "inStock": true
  },
  {
    "id": "odaz-665017",
    "sku": "6942109587393",
    "name": "Туузан штрих M&G ACT76471",
    "brand": "M&G",
    "categoryId": "stationery",
    "priceMnt": 2500,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/1b9a4e02-0914-4820-a56a-e05b5e2803fa.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1b9a4e02-0914-4820-a56a-e05b5e2803fa.jpg"
    ],
    "shortDescription": "Туузан штрих M&G ACT76471",
    "specs": [
      "Туузан штрих M&G ACT76471"
    ],
    "inStock": true
  },
  {
    "id": "odaz-665009",
    "sku": "6939789319390",
    "name": "Тодруулагч MP740915",
    "brand": "ODAZ",
    "categoryId": "stationery",
    "priceMnt": 2500,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/158e8f3e-a9b4-4c56-9195-1119cf0d1cd9.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/158e8f3e-a9b4-4c56-9195-1119cf0d1cd9.jpg"
    ],
    "shortDescription": "Тодруулагч MP740915",
    "specs": [
      "Тодруулагч MP740915"
    ],
    "inStock": true
  },
  {
    "id": "odaz-665011",
    "sku": "88588741724103",
    "name": "Тодруулагч  Double A",
    "brand": "Double A",
    "categoryId": "stationery",
    "priceMnt": 2000,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/a120ae2d-3861-400f-adb5-5573b02881dc.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a120ae2d-3861-400f-adb5-5573b02881dc.jpg"
    ],
    "shortDescription": "Тодруулагч Double A",
    "specs": [
      "Тодруулагч  Double A"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664941",
    "sku": "6973511067968",
    "name": "Баллуур 3211",
    "brand": "ODAZ",
    "categoryId": "stationery",
    "priceMnt": 2000,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/6f5d3d43-34f8-41f7-9a82-09dcb88bd31a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6f5d3d43-34f8-41f7-9a82-09dcb88bd31a.jpg"
    ],
    "shortDescription": "Баллуур 3211",
    "specs": [
      "Баллуур 3211"
    ],
    "inStock": true
  },
  {
    "id": "odaz-665022",
    "sku": "6942109587232",
    "name": "Туузан штрик M&G ACT75671",
    "brand": "M&G",
    "categoryId": "stationery",
    "priceMnt": 1700,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/5e7c4c55-55fe-47ae-8445-a005a9fe3bb7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5e7c4c55-55fe-47ae-8445-a005a9fe3bb7.jpg"
    ],
    "shortDescription": "Туузан штрик M&G ACT75671",
    "specs": [
      "Туузан штрик M&G ACT75671"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664996",
    "sku": "6921734988065",
    "name": "Тодруулагч DLS625",
    "brand": "Deli",
    "categoryId": "stationery",
    "priceMnt": 1500,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/8781b458-8090-4e4c-99a0-7fdea8fda1c3.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8781b458-8090-4e4c-99a0-7fdea8fda1c3.jpg"
    ],
    "shortDescription": "Тодруулагч DLS625",
    "specs": [
      "Тодруулагч DLS625"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664939",
    "sku": "6942233642654",
    "name": "Баллуур VP197",
    "brand": "ODAZ",
    "categoryId": "stationery",
    "priceMnt": 1300,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/942cfcaf-d468-464a-9851-9ed2fee1e7cf.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/942cfcaf-d468-464a-9851-9ed2fee1e7cf.jpg"
    ],
    "shortDescription": "Баллуур VP197 2талаар арилгадаг",
    "specs": [
      "Баллуур VP197 2талаар арилгадаг"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664943",
    "sku": "6921734996039",
    "name": "Баллуур Deli 71106",
    "brand": "Deli",
    "categoryId": "stationery",
    "priceMnt": 900,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/4ef5fcbe-e715-4e36-8a28-64bae219d8f2.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4ef5fcbe-e715-4e36-8a28-64bae219d8f2.jpg"
    ],
    "shortDescription": "Баллуур Deli 71106",
    "specs": [
      "Баллуур Deli 71106"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664958",
    "sku": "6941798415413",
    "name": "Баллуур VP406 Deli",
    "brand": "Deli",
    "categoryId": "stationery",
    "priceMnt": 400,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/a8a15e3d-64dd-404d-be5e-7d6c75f93af7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a8a15e3d-64dd-404d-be5e-7d6c75f93af7.jpg"
    ],
    "shortDescription": "Баллуур VP406 Deli",
    "specs": [
      "Баллуур VP406 Deli"
    ],
    "inStock": true
  },
  {
    "id": "odaz-664955",
    "sku": "6941798458311",
    "name": "Баллуур VP411 Dl",
    "brand": "Deli",
    "categoryId": "stationery",
    "priceMnt": 400,
    "badge": "Бичиг хэрэг",
    "imageUrl": "https://cdn.zochil.shop/6b9eb58d-f060-481f-bf37-e7a9a8e5c924.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6b9eb58d-f060-481f-bf37-e7a9a8e5c924.jpg"
    ],
    "shortDescription": "Баллуур VP411 Dl",
    "specs": [
      "Баллуур VP411 Dl"
    ],
    "inStock": true
  }
];

export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPriceMnt || product.originalPriceMnt <= product.priceMnt) {
    return null;
  }
  return Math.round(
    ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) * 100,
  );
}
