export interface NamePair { en: string; bn: string; }

export const DIVISIONS: NamePair[] = [
  { en: "Barishal", bn: "বরিশাল" },
  { en: "Chattogram", bn: "চট্টগ্রাম" },
  { en: "Dhaka", bn: "ঢাকা" },
  { en: "Khulna", bn: "খুলনা" },
  { en: "Mymensingh", bn: "ময়মনসিংহ" },
  { en: "Rajshahi", bn: "রাজশাহী" },
  { en: "Rangpur", bn: "রংপুর" },
  { en: "Sylhet", bn: "সিলেট" }
];

export const DISTRICTS: Record<string, NamePair[]> = {
  "Rajshahi": [
    { en: "Bogura", bn: "বগুড়া" },
    { en: "Joypurhat", bn: "জয়পুরহাট" },
    { en: "Naogaon", bn: "নওগাঁ" },
    { en: "Natore", bn: "নাটোর" },
    { en: "Chapai Nawabganj", bn: "চাঁপাইনবাবগঞ্জ" },
    { en: "Pabna", bn: "পাবনা" },
    { en: "Rajshahi", bn: "রাজশাহী" },
    { en: "Sirajganj", bn: "সিরাজগঞ্জ" }
  ],
  "Dhaka": [
    { en: "Dhaka", bn: "ঢাকা" },
    { en: "Gazipur", bn: "গাজীপুর" },
    { en: "Kishoreganj", bn: "কিশোরগঞ্জ" },
    { en: "Manikganj", bn: "মানিকগঞ্জ" },
    { en: "Munshiganj", bn: "মুন্সীগঞ্জ" },
    { en: "Narayanganj", bn: "নারায়ণগঞ্জ" },
    { en: "Narsingdi", bn: "নরসিংদী" },
    { en: "Tangail", bn: "টাঙ্গাইল" },
    { en: "Faridpur", bn: "ফরিদপুর" },
    { en: "Gopalganj", bn: "গোপালগঞ্জ" },
    { en: "Madaripur", bn: "মাদারীপুর" },
    { en: "Rajbari", bn: "রাজবাড়ী" },
    { en: "Shariatpur", bn: "শরীয়তপুর" }
  ],
  "Rangpur": [
    { en: "Dinajpur", bn: "দিনাজপুর" },
    { en: "Gaibandha", bn: "গাইবান্ধা" },
    { en: "Kurigram", bn: "কুড়িগ্রাম" },
    { en: "Lalmonirhat", bn: "লালমনিরহাট" },
    { en: "Nilphamari", bn: "নীলফামারী" },
    { en: "Panchagarh", bn: "পঞ্চগড়" },
    { en: "Rangpur", bn: "রংপুর" },
    { en: "Thakurgaon", bn: "ঠাকুরগাঁও" }
  ],
  "Barishal": [
    { en: "Barishal", bn: "বরিশাল" },
    { en: "Barguna", bn: "বরগুনা" },
    { en: "Bhola", bn: "ভোলা" },
    { en: "Jhalokati", bn: "ঝালকাঠি" },
    { en: "Patuakhali", bn: "পটুয়াখালী" },
    { en: "Pirojpur", bn: "পিরোজপুর" }
  ],
  "Chattogram": [
    { en: "Chattogram", bn: "চট্টগ্রাম" },
    { en: "Cox's Bazar", bn: "কক্সবাজার" },
    { en: "Bandarban", bn: "বান্দরবান" },
    { en: "Brahmanbaria", bn: "ব্রাহ্মণবাড়িয়া" },
    { en: "Chandpur", bn: "চাঁদপুর" },
    { en: "Cumilla", bn: "কুমিল্লা" },
    { en: "Feni", bn: "ফেনী" },
    { en: "Khagrachhari", bn: "খাগড়াছড়ি" },
    { en: "Lakshmipur", bn: "লক্ষ্মীপুর" },
    { en: "Noakhali", bn: "নোয়াখালী" },
    { en: "Rangamati", bn: "রাঙ্গামাটি" }
  ],
  "Khulna": [
    { en: "Bagerhat", bn: "বাগেরহাট" },
    { en: "Chuadanga", bn: "চুয়াডাঙ্গা" },
    { en: "Jessore", bn: "যশোর" },
    { en: "Jhenaidah", bn: "ঝিনাইদহ" },
    { en: "Khulna", bn: "খুলনা" },
    { en: "Kushtia", bn: "কুষ্টিয়া" },
    { en: "Magura", bn: "মাগুরা" },
    { en: "Meherpur", bn: "মেহেরপুর" },
    { en: "Narail", bn: "নড়াইল" },
    { en: "Satkhira", bn: "সাতক্ষীরা" }
  ],
  "Mymensingh": [
    { en: "Mymensingh", bn: "ময়মনসিংহ" },
    { en: "Jamalpur", bn: "জামালপুর" },
    { en: "Netrokona", bn: "নেত্রকোণা" },
    { en: "Sherpur", bn: "শেরপুর" }
  ],
  "Sylhet": [
    { en: "Sylhet", bn: "সিলেট" },
    { en: "Habiganj", bn: "হবিগঞ্জ" },
    { en: "Moulvibazar", bn: "মৌলভীবাজার" },
    { en: "Sunamganj", bn: "সুনামগঞ্জ" }
  ]
};

export const UPAZILLAS: Record<string, NamePair[]> = {
  "Bogura": [
    { en: "Bogura Sadar", bn: "বগুড়া সদর" },
    { en: "Adamdighi", bn: "আদমদীঘি" },
    { en: "Dhunat", bn: "ধুনট" },
    { en: "Dhupchanchia", bn: "দুপচাঁচিয়া" },
    { en: "Gabtali", bn: "গাবতলী" },
    { en: "Kahaloo", bn: "কাহালু" },
    { en: "Nandigram", bn: "নন্দীগ্রাম" },
    { en: "Sariakandi", bn: "সারিয়াকান্দি" },
    { en: "Sherpur", bn: "শেরপুর" },
    { en: "Shibganj", bn: "শিবগঞ্জ" },
    { en: "Sonatola", bn: "সোনাতলা" },
    { en: "Shajahanpur", bn: "শাজাহানপুর" }
  ],
  "Rajshahi": [
    { en: "Bagha", bn: "বাঘা" },
    { en: "Bagmara", bn: "বাগমারা" },
    { en: "Charghat", bn: "চারঘাট" },
    { en: "Durgapur", bn: "দুর্গাপুর" },
    { en: "Godagari", bn: "গোদাগাড়ী" },
    { en: "Mohanpur", bn: "মোহনপুর" },
    { en: "Paba", bn: "পবা" },
    { en: "Puthia", bn: "পুঠিয়া" },
    { en: "Tanore", bn: "তানোর" }
  ],
  "Dhaka": [
    { en: "Dhamrai", bn: "ধামরাই" },
    { en: "Dohar", bn: "দোহার" },
    { en: "Keraniganj", bn: "কেরানীগঞ্জ" },
    { en: "Nawabganj", bn: "নবাবগঞ্জ" },
    { en: "Savar", bn: "সাভার" }
  ],
  "Gazipur": [
    { en: "Gazipur Sadar", bn: "গাজীপুর সদর" },
    { en: "Kaliakair", bn: "কালিয়াকৈর" },
    { en: "Kaliganj", bn: "কালীগঞ্জ" },
    { en: "Kapasia", bn: "কাপাসিয়া" },
    { en: "Sreepur", bn: "শ্রীপুর" }
  ],
  "Mymensingh": [
    { en: "Mymensingh Sadar", bn: "ময়মনসিংহ সদর" },
    { en: "Bhaluka", bn: "ভালুকা" },
    { en: "Dhobaura", bn: "ধোবাউড়া" },
    { en: "Fulbaria", bn: "ফুলবাড়ীয়া" },
    { en: "Gaffargaon", bn: "গফরগাঁও" },
    { en: "Gauripur", bn: "গৌরীপুর" },
    { en: "Haluaghat", bn: "হালুয়াঘাট" },
    { en: "Ishwarganj", bn: "ঈশ্বরগঞ্জ" },
    { en: "Muktagacha", bn: "মুক্তাগাছা" },
    { en: "Nandail", bn: "নন্দাইল" },
    { en: "Phulpur", bn: "ফুলপুর" },
    { en: "Trishal", bn: "ত্রিশাল" }
  ],
  "Barishal": [
    { en: "Barishal Sadar", bn: "বরিশাল সদর" },
    { en: "Agailjhara", bn: "আগৈলঝাড়া" },
    { en: "Babuganj", bn: "বাবুগঞ্জ" },
    { en: "Bakerganj", bn: "বাকেরগঞ্জ" },
    { en: "Banaripara", bn: "বানারীপাড়া" },
    { en: "Gaurnadi", bn: "গৌরনদী" },
    { en: "Hizla", bn: "হিজলা" },
    { en: "Mehendiganj", bn: "মেহেন্দিগঞ্জ" },
    { en: "Muladi", bn: "মুলাদী" },
    { en: "Wazirpur", bn: "উজিরপুর" }
  ],
  "Sylhet": [
    { en: "Sylhet Sadar", bn: "সিলেট সদর" },
    { en: "Balaganj", bn: "বালাগঞ্জ" },
    { en: "Beanibazar", bn: "বিয়ানীবাজার" },
    { en: "Bishwanath", bn: "বিশ্বনাথ" },
    { en: "Companiganj", bn: "কোম্পানীগঞ্জ" },
    { en: "Fenchuganj", bn: "ফেঞ্চুগঞ্জ" },
    { en: "Golapganj", bn: "গোলাপগঞ্জ" },
    { en: "Gowainghat", bn: "গোয়াইনঘাট" },
    { en: "Jaintiapur", bn: "জৈন্তাপুর" },
    { en: "Kanaighat", bn: "কানাইঘাট" },
    { en: "Zakiganj", bn: "জকিগঞ্জ" },
    { en: "Dakshin Surma", bn: "দক্ষিণ সুরমা" }
  ],
  "Chattogram": [
    { en: "Anwara", bn: "আনোয়ারা" },
    { en: "Banshkhali", bn: "বাঁশখালী" },
    { en: "Boalkhali", bn: "বোয়ালখালী" },
    { en: "Chandanaish", bn: "চন্দনাইশ" },
    { en: "Fatikchhari", bn: "ফটিকছড়ি" },
    { en: "Hathazari", bn: "হাটহাজারী" },
    { en: "Lohagara", bn: "লোহাগাড়া" },
    { en: "Mirsharai", bn: "মীরসরাই" },
    { en: "Patiya", bn: "পটিয়া" },
    { en: "Rangunia", bn: "রাঙ্গুনিয়া" },
    { en: "Raozan", bn: "রাউজান" },
    { en: "Sandwip", bn: "সন্দ্বীপ" },
    { en: "Satkania", bn: "সাতকানিয়া" },
    { en: "Sitakunda", bn: "সীতাকুণ্ড" }
  ],
  "Khulna": [
    { en: "Batiaghata", bn: "বটিয়াঘাটা" },
    { en: "Dacope", bn: "দাকোপ" },
    { en: "Dumuria", bn: "ডুমুরিয়া" },
    { en: "Dighalia", bn: "দিঘলিয়া" },
    { en: "Koyra", bn: "কয়রা" },
    { en: "Paikgachha", bn: "পাইকগাছা" },
    { en: "Phultala", bn: "ফুলতলা" },
    { en: "Rupsha", bn: "রূপসা" },
    { en: "Terokhada", bn: "তেরখাদা" }
  ],
  "Dinajpur": [
    { en: "Dinajpur Sadar", bn: "দিনাজপুর সদর" },
    { en: "Birganj", bn: "বীরগঞ্জ" },
    { en: "Biral", bn: "বিরল" },
    { en: "Bochaganj", bn: "বোচাগঞ্জ" },
    { en: "Chirirbandar", bn: "চিরিরবন্দর" },
    { en: "Phulbari", bn: "ফুলবাড়ী" },
    { en: "Ghoraghat", bn: "ঘোড়াঘাট" },
    { en: "Hakimpur", bn: "হাকিমপুর" },
    { en: "Kaharole", bn: "কাহারোল" },
    { en: "Khansama", bn: "খানসামা" },
    { en: "Nawabganj", bn: "নবাবগঞ্জ" },
    { en: "Parbatipur", bn: "পার্বতীপুর" }
  ],
  "Jessore": [
    { en: "Abhaynagar", bn: "অভয়নগর" },
    { en: "Bagherpara", bn: "বাঘেরপাড়া" },
    { en: "Chaugachha", bn: "চৌগাছা" },
    { en: "Jhikargachha", bn: "ঝিকরগাছা" },
    { en: "Keshabpur", bn: "কেশবপুর" },
    { en: "Jessore Sadar", bn: "যশোর সদর" },
    { en: "Manirampur", bn: "মণিরামপুর" },
    { en: "Sharsha", bn: "শার্শা" }
  ],
  "Cumilla": [
    { en: "Barura", bn: "বরুড়া" },
    { en: "Brahmanpara", bn: "ব্রাহ্মণপাড়া" },
    { en: "Burichang", bn: "বুড়িচং" },
    { en: "Chandina", bn: "চান্দিনা" },
    { en: "Chauddagram", bn: "চৌদ্দগ্রাম" },
    { en: "Daudkandi", bn: "দাউদকান্দি" },
    { en: "Debidwar", bn: "দেবিদ্বার" },
    { en: "Homna", bn: "হোমনা" },
    { en: "Laksam", bn: "লাকসাম" },
    { en: "Muradnagar", bn: "মুরাদনগর" },
    { en: "Nangalkot", bn: "নাঙ্গলকোট" },
    { en: "Cumilla Sadar", bn: "কুমিল্লা সদর" },
    { en: "Meghna", bn: "মেঘনা" },
    { en: "Monohargonj", bn: "মনোহরগঞ্জ" },
    { en: "Sadar South", bn: "সদর দক্ষিণ" },
    { en: "Titas", bn: "তিতাস" }
  ],
  "Satkhira": [
    { en: "Satkhira Sadar", bn: "সাতক্ষীরা সদর" },
    { en: "Assasuni", bn: "আশাশুনি" },
    { en: "Debhata", bn: "দেবহাটা" },
    { en: "Kalaroa", bn: "কলারোয়া" },
    { en: "Kaliganj", bn: "কালীগঞ্জ" },
    { en: "Shyamnagar", bn: "শ্যামনগর" },
    { en: "Tala", bn: "তালা" }
  ]
};

export const CROP_CATEGORIES = [
  { id: 'field_crops', bn: 'মাঠ ফসল (Field Crops)' },
  { id: 'vegetables', bn: 'শাকসবজি (Vegetables)' },
  { id: 'fruits', bn: 'ফলমূল (Fruits)' },
  { id: 'spices', bn: 'মসলা (Spices)' }
];

export const CROPS = [
  // Field Crops
  { id: 'Rice', bn: 'ধান', category: 'field_crops' },
  { id: 'Maize', bn: 'ভুট্টা', category: 'field_crops' },
  { id: 'Wheat', bn: 'গম', category: 'field_crops' },
  { id: 'Jute', bn: 'পাট', category: 'field_crops' },
  { id: 'Mustard', bn: 'সরিষা', category: 'field_crops' },
  { id: 'Sugarcane', bn: 'আখ', category: 'field_crops' },
  { id: 'Lentil', bn: 'মসুর ডাল', category: 'field_crops' },
  
  // Vegetables
  { id: 'Potato', bn: 'আলু', category: 'vegetables' },
  { id: 'Tomato', bn: 'টমেটো', category: 'vegetables' },
  { id: 'Brinjal', bn: 'বেগুন', category: 'vegetables' },
  { id: 'Cabbage', bn: 'বাঁধাকপি', category: 'vegetables' },
  { id: 'Cauliflower', bn: 'ফুলকপি', category: 'vegetables' },
  { id: 'Radish', bn: 'মুলা', category: 'vegetables' },
  { id: 'Bean', bn: 'শিম', category: 'vegetables' },
  { id: 'Gourd', bn: 'লাউ/কুমড়া', category: 'vegetables' },
  { id: 'Okra', bn: 'ঢেঁড়স', category: 'vegetables' },
  
  // Fruits
  { id: 'Mango', bn: 'আম', category: 'fruits' },
  { id: 'Banana', bn: 'কলা', category: 'fruits' },
  { id: 'Guava', bn: 'পেয়ারা', category: 'fruits' },
  { id: 'Litchi', bn: 'লিচু', category: 'fruits' },
  { id: 'Lemon', bn: 'লেবু', category: 'fruits' },
  { id: 'Papaya', bn: 'পেঁপে', category: 'fruits' },
  { id: 'Watermelon', bn: 'তরমুজ', category: 'fruits' },
  { id: 'Jackfruit', bn: 'কাঁঠাল', category: 'fruits' },
  { id: 'DragonFruit', bn: 'ড্রাগন ফল', category: 'fruits' },
  { id: 'Pineapple', bn: 'আনারস', category: 'fruits' },
  { id: 'Pomegranate', bn: 'ডালিম', category: 'fruits' },
  
  // Spices
  { id: 'Onion', bn: 'পেঁয়াজ', category: 'spices' },
  { id: 'Chili', bn: 'মরিচ', category: 'spices' },
  { id: 'Garlic', bn: 'রসুন', category: 'spices' },
  { id: 'Ginger', bn: 'আদা', category: 'spices' },
  { id: 'Turmeric', bn: 'হলুদ', category: 'spices' }
];
