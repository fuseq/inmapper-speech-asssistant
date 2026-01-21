// ========================================
// Turkish Suffix Helper - Türkçe Ek Uyumu
// ========================================

const TurkishSuffix = {
    // Kalın ünlüler (back vowels)
    backVowels: ['a', 'ı', 'o', 'u'],
    
    // İnce ünlüler (front vowels)  
    frontVowels: ['e', 'i', 'ö', 'ü'],
    
    // Sert ünsüzler (voiceless consonants) - bunlardan sonra -ta/-te kullanılır
    voicelessConsonants: ['f', 's', 't', 'k', 'ç', 'ş', 'h', 'p'],
    
    // Rakamların okunuşları (son ünlü ve ünsüz için)
    numberPronunciations: {
        '0': { lastVowel: 'ı', lastConsonant: 'r', word: 'sıfır' },
        '1': { lastVowel: 'i', lastConsonant: 'r', word: 'bir' },
        '2': { lastVowel: 'i', lastConsonant: 'i', word: 'iki' },  // ünlüyle bitiyor
        '3': { lastVowel: 'ü', lastConsonant: 'ç', word: 'üç' },
        '4': { lastVowel: 'ö', lastConsonant: 't', word: 'dört' },
        '5': { lastVowel: 'e', lastConsonant: 'ş', word: 'beş' },
        '6': { lastVowel: 'ı', lastConsonant: 'ı', word: 'altı' }, // ünlüyle bitiyor
        '7': { lastVowel: 'i', lastConsonant: 'i', word: 'yedi' }, // ünlüyle bitiyor
        '8': { lastVowel: 'i', lastConsonant: 'z', word: 'sekiz' },
        '9': { lastVowel: 'u', lastConsonant: 'z', word: 'dokuz' }
    },

    /**
     * Kelimenin son ünlüsünü bulur
     */
    getLastVowel(word) {
        const allVowels = [...this.backVowels, ...this.frontVowels];
        const chars = word.toLowerCase().split('').reverse();
        
        // Son karakter rakam mı kontrol et
        const lastChar = word.slice(-1);
        if (this.numberPronunciations[lastChar]) {
            return this.numberPronunciations[lastChar].lastVowel;
        }
        
        for (const char of chars) {
            if (allVowels.includes(char)) {
                return char;
            }
        }
        return 'a'; // varsayılan
    },

    /**
     * Kelimenin son karakterini/sesini bulur
     */
    getLastSound(word) {
        const lastChar = word.slice(-1).toLowerCase();
        
        // Rakam kontrolü
        if (this.numberPronunciations[lastChar]) {
            return this.numberPronunciations[lastChar].lastConsonant;
        }
        
        return lastChar;
    },

    /**
     * Son ünlü kalın mı (back vowel)?
     */
    isBackVowel(vowel) {
        return this.backVowels.includes(vowel.toLowerCase());
    },

    /**
     * Son ses ünlü mü?
     */
    isVowel(char) {
        const allVowels = [...this.backVowels, ...this.frontVowels];
        return allVowels.includes(char.toLowerCase());
    },

    /**
     * Son ses sert ünsüz mü?
     */
    isVoiceless(char) {
        return this.voicelessConsonants.includes(char.toLowerCase());
    },

    /**
     * Bulunma hali eki (-da/-de/-ta/-te)
     * Örnek: "Starbucks'ta", "Mavi'de", "1. Kat'ta", "Bodrum 2'de"
     */
    getLocativeSuffix(word) {
        const lastVowel = this.getLastVowel(word);
        const lastSound = this.getLastSound(word);
        
        // Sert ünsüzle bitiyorsa -ta/-te, değilse -da/-de
        const isHard = this.isVoiceless(lastSound);
        
        if (this.isBackVowel(lastVowel)) {
            return isHard ? "'ta" : "'da";
        } else {
            return isHard ? "'te" : "'de";
        }
    },

    /**
     * Yönelme hali eki (-a/-e/-ya/-ye)
     * Örnek: "Starbucks'a", "Mavi'ye", "1. Kat'a", "Bodrum 2'ye"
     */
    getDativeSuffix(word) {
        const lastVowel = this.getLastVowel(word);
        const lastSound = this.getLastSound(word);
        
        // Ünlüyle bitiyorsa kaynaştırma harfi (y) eklenir
        const needsBuffer = this.isVowel(lastSound);
        
        if (this.isBackVowel(lastVowel)) {
            return needsBuffer ? "'ya" : "'a";
        } else {
            return needsBuffer ? "'ye" : "'e";
        }
    },

    /**
     * Ayrılma hali eki (-dan/-den/-tan/-ten)
     * Örnek: "Starbucks'tan", "Mavi'den"
     */
    getAblativeSuffix(word) {
        const lastVowel = this.getLastVowel(word);
        const lastSound = this.getLastSound(word);
        
        const isHard = this.isVoiceless(lastSound);
        
        if (this.isBackVowel(lastVowel)) {
            return isHard ? "'tan" : "'dan";
        } else {
            return isHard ? "'ten" : "'den";
        }
    },

    /**
     * Kelimeye bulunma hali ekler
     */
    withLocative(word) {
        return word + this.getLocativeSuffix(word);
    },

    /**
     * Kelimeye yönelme hali ekler
     */
    withDative(word) {
        return word + this.getDativeSuffix(word);
    },

    /**
     * Kelimeye ayrılma hali ekler
     */
    withAblative(word) {
        return word + this.getAblativeSuffix(word);
    }
};

// Test örnekleri (konsol için)
// console.log(TurkishSuffix.withLocative("Bodrum 2"));  // Bodrum 2'de
// console.log(TurkishSuffix.withLocative("Bodrum 3"));  // Bodrum 3'te
// console.log(TurkishSuffix.withLocative("1. Kat"));    // 1. Kat'ta
// console.log(TurkishSuffix.withLocative("Zemin Kat")); // Zemin Kat'ta
// console.log(TurkishSuffix.withLocative("Starbucks")); // Starbucks'ta
// console.log(TurkishSuffix.withDative("Bodrum 2"));    // Bodrum 2'ye
// console.log(TurkishSuffix.withDative("1. Kat"));      // 1. Kat'a

