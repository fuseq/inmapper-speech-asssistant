// ========================================
// Phonetic Dictionary - İngilizce/Yabancı Markaların Türkçe Telaffuzu
// ========================================

const PhoneticDictionary = {
    // Marka isimlerinin Türkçe fonetik karşılıkları
    // Format: "Orijinal" : "Türkçe Telaffuz"
    
    dictionary: {
        // ========== MODA & GİYİM ==========
        "Abdullah Kiğılı Exclusive Cut": "Abdullah Kiğılı Ekskluziv Kat",
        "Victoria's Secret": "Viktoryas Sikret",
        "Victoria's Secret Pink": "Viktoryas Sikret Pink",
        "Voi Coffee Company": "Voy Kafi Kampani",
        "Starbucks": "Starbaks",
        "Starbucks (Zorlu PSM)": "Starbaks",
        "Nike by Levazım": "Nayk bay Levazım",
        "H&M": "Eyç End Em",
        "Calvin Klein Jeans": "Kelvin Klayn Cins",
        "Tommy Hilfiger": "Tomi Hilfiger",
        "Levi's": "Livays",
        "Gap": "Gep",
        "COS": "Kos",
        "Brooks Brothers": "Bruks Bradırs",
        "Under Armour": "Andır Armır",
        "Columbia": "Kolambiya",
        "Skechers": "Skeçırs",
        "Lacoste": "Lakost",
        "US Polo Assn.": "Yu Es Polo",
        "Gant": "Gent",
        "Nautica": "Natiça",
        "Diesel": "Dizel",
        "Guess": "Ges",
        "Moncler": "Monkler",
        "Golden Goose": "Goldın Gus",
        "Vilebrequin": "Vilbreken",
        "Bluemint": "Blumint",
        "Alo Yoga": "Alo Yoga",
        "Peak": "Pik",
        "Asics": "Asiks",
        
        // ========== LÜKS MARKALAR ==========
        "Louis Vuitton": "Lui Viton",
        "Gucci": "Guçi",
        "Chanel": "Şanel",
        "Dior": "Diyor",
        "Prada": "Prada",
        "Burberry": "Börberi",
        "Balenciaga": "Balensiyaga",
        "Alexander McQueen": "Aleksandır Makkuin",
        "Balmain": "Balmein",
        "Bottega Veneta": "Bottega Veneta",
        "Fendi": "Fendi",
        "Valentino": "Valentino",
        "Dolce & Gabbana": "Dolçe End Gabbana",
        "Celine": "Selin",
        "Loro Piana": "Loro Piyana",
        "Tod's": "Tods",
        "Miu Miu": "Miu Miu",
        "Elie Saab": "Eli Sab",
        "Bvlgari": "Bulgari",
        "Chopard": "Şopar",
        "Pinko": "Pinko",
        "Twinset Milano": "Tvinset Milano",
        
        // ========== SAAT & MÜCEVHER ==========
        "Rolex": "Roleks",
        "IWC Schaffhausen": "Ay Vi Si Şafhauzen",
        "Franck Muller": "Frank Müler",
        "Tiffany & Co.": "Tifani End Ko",
        "Swarovski": "Svarovski",
        "Panerai": "Paneray",
        "Pomellato": "Pomelato",
        "MontBlanc": "Monblan",
        
        // ========== KOZMETİK & BAKIM ==========
        "Sephora": "Sefora",
        "MAC": "Mek",
        "Bobbi Brown": "Bobi Braun",
        "Kiehl's": "Kils",
        "Jo Malone": "Co Malon",
        "L'Occitane": "Loksitan",
        "Yves Rocher": "İv Roşe",
        "KIKO Milano": "Kiko Milano",
        "Atelier Rebul": "Atelyey Rebul",
        "Dyson": "Daysın",
        
        // ========== EV & YAŞAM ==========
        "English Home": "İngliş Houm",
        "Nespresso": "Nespreso",
        "Zwilling": "Zviling",
        "Miele": "Miele",
        "Linens": "Linıns",
        
        // ========== ELEKTRONİK & TEKNOLOJİ ==========
        "Apple": "Epıl",
        "JBL": "Cey Bi El",
        "Harman Kardon": "Harman Kardın",
        "MediaMarkt": "Medya Markt",
        "Dyson": "Daysın",
        
        // ========== YEME & İÇME ==========
        "Burger King": "Börger King",
        "McDonald's": "Mekdonalds",
        "Popeyes": "Popays",
        "Carl's Jr.": "Karls Cüniır",
        "Arby's": "Arbis",
        "BigChefs": "Big Şefs",
        "Cup of Joy": "Kap ov Coy",
        "Green Salads": "Grin Salads",
        "Hello Sweetie": "Helo Sviti",
        "Happy Moon's": "Hepi Muns",
        "Five O'Clock": "Fayv o Klok",
        "Plus Kitchen": "Plas Kiçın",
        "Bites & Beats": "Bayts End Bits",
        "Godiva": "Godiva",
        "Fauchon Paris": "Foşon Paris",
        "Caffe Nero": "Kafe Nero",
        "SushiCo": "Suşiko",
        "Eataly": "İtali",
        "Cantinery": "Kantineri",
        "Brandy's": "Brendis",
        "Greenwich": "Griniç",
        "Walkers Bar": "Vokırs Bar",
        "Cheers Bar&Bar Food": "Çiyırs Bar End Bar Fud",
        "Long Bar": "Long Bar",
        "Focamia": "Fokamya",
        "Ppang": "Pang",
        "Marie Antoinette Chocolatier": "Mari Antuanet Şokolatiye",
        "Terazza Italia": "Terazza İtalya",
        "Tartine et Chocolat": "Tartin e Şokola",
        "The Bo Viera / Besa Grup": "Dı Bo Viyera Besa Grup",
        
        // ========== BAR & EĞLENCE ==========
        "The Grungy": "Dı Granci",
        "%100 Pub": "Yüzde Yüz Pab",
        "Lounge 6": "Launc Altı",
        
        // ========== MAĞAZALAR & HİZMETLER ==========
        "House of Design": "Haus ov Dizayn",
        "House of SuperStep": "Haus ov Süperstep",
        "Sneaks Up": "Sniks Ap",
        "Inside Flowers": "İnsayd Flavırs",
        "Toyzz Shop": "Toyz Şop",
        "Tax Free Zone ()": "Teks Fri Zon",
        "B&G Store": "Bi End Ci Stor",
        "D&R": "Di End Ar",
        "Really": "Rili",
        "Watsons": "Vatsıns",
        "Easy Point": "İzi Poynt",
      
        "Tumi": "Tumi",
        "Kipling": "Kipling",
        "Kwanpen": "Kvanpen",
        "Camper": "Kempır",
        "Aldo": "Aldo",
        "Mocassini": "Mokasini",
       
        "Jacadi Paris": "Cakadi Paris",
        "Minycenter Carter's": "Minisentır Kartırs",
       
        "Intimissimi": "İntimissimi",
        "Intimissimi Uomo": "İntimissimi Uomo",
        "Calzedonia": "Kalzedonia",
        "Falconeri": "Falkoneri",

        "Words & Papers Int. Law Bureau": "Vörds End Peypırs",
        "Lamy": "Lami",
      
        "Center": "Sentır",
        "Zorlu Center": "Zorlu Sentır",
        "Center'da": "Sentır'da",
        "Center'a": "Sentır'a",
        "Center'ın": "Sentır'ın",
        "Shopping": "Şoping",
        "Store": "Stor",
        "Shop": "Şop",
        "Coffee": "Kafi",
        "Company": "Kampani",
        "Kitchen": "Kiçın",
        "House": "Haus",
        "Home": "Houm",
        "Beauty": "Byuti",
        "Fashion": "Feşın",
        "Style": "Stayl",
        "Design": "Dizayn",
        "Collection": "Kolekşın",
        "Exclusive": "Ekskluziv",
        "Premium": "Primyum",
        "Boutique": "Butik",
        "Gallery": "Galeri",
        "Lounge": "Launc",
        "Bar": "Bar",
        "Cafe": "Kafe",
        "Restaurant": "Restoran",
        
       
        "Raffles Istanbul": "Rafıls İstanbul",
        "Raffles Spa": "Rafıls Spa",
        "W Clinics": "Dablyu Kliniks",
        "Sail Loft Vakkorama": "Seyl Loft Vakkorama",
        "Crossing": "Krosing",
        "Global Blue (Beymen)": "Global Blu",
        "HeartBeat": "Hartbit",
        "Les Benjamins": "Le Bencamins",
        "Studio": "Stüdyo",
        "Network": "Netvörk",
        "Welldone": "Veldone",
        "Concierge": "Konsiyerj",
        "Tricon": "Traykon",
        "Perspective": "Perspektiv",
        "Touche": "Tuşe",
        "Any": "Eni",
        "Twist": "Tvist",
        "Bee Goddess": "Bi Gades",
        "Kısmet by Milka": "Kısmet bay Milka"
    },

    /**
     * Metindeki marka isimlerini fonetik karşılıklarıyla değiştirir
     * @param {string} text - Orijinal metin
     * @returns {string} - Fonetik düzeltilmiş metin
     */
    convert(text) {
        let result = text;
        
        // Uzun isimlerden kısa isimlere doğru sırala (önce uzun eşleşmeler)
        const sortedKeys = Object.keys(this.dictionary).sort((a, b) => b.length - a.length);
        
        for (const original of sortedKeys) {
            const phonetic = this.dictionary[original];
            // Case-insensitive arama, orijinal case'i koruyarak değiştir
            const regex = new RegExp(this.escapeRegex(original), 'gi');
            result = result.replace(regex, phonetic);
        }
        
        return result;
    },

    /**
     * Regex özel karakterlerini escape eder
     */
    escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    },

    /**
     * Bir kelimenin sözlükte olup olmadığını kontrol eder
     */
    has(word) {
        return Object.keys(this.dictionary).some(
            key => key.toLowerCase() === word.toLowerCase()
        );
    },

    /**
     * Sözlüğe yeni kelime ekler
     */
    add(original, phonetic) {
        this.dictionary[original] = phonetic;
    }
};

