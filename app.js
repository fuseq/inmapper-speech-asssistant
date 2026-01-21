// ========================================
// InMapper Speech Assistant - Main App
// ========================================

class SpeechAssistant {
    constructor() {
        // DOM Elements - Bottom Sheet Structure
        this.bottomSheet = document.getElementById('bottomSheet');
        this.searchInput = document.getElementById('searchInput');
        this.searchResults = document.getElementById('searchResults');
        this.categoryGrid = document.getElementById('categoryGrid');
        this.categoryBtns = document.querySelectorAll('.category-btn');
        
        // Assistant Panel Elements
        this.assistantBtn = document.getElementById('assistantBtn');
        this.assistantPanel = document.getElementById('assistantPanel');
        this.voiceBtn = document.getElementById('voiceBtn');
        this.chatHistory = document.getElementById('chatHistory');
        this.listeningIndicator = document.getElementById('listeningIndicator');
        this.statusText = document.getElementById('statusText');
        this.suggestionChips = document.querySelectorAll('.suggestion-chip');
        this.quickSuggestionsWrapper = document.querySelector('.quick-suggestions-wrapper');
        
        // Chat Input Elements
        this.chatInput = document.getElementById('chatInput');
        this.chatInputBox = document.getElementById('chatInputBox');
        this.inputWaveform = document.getElementById('inputWaveform');
        
        // Language Selector Elements
        this.languageSelector = document.getElementById('languageSelector');
        this.languageBtn = document.getElementById('languageBtn');
        this.languageDropdown = document.getElementById('languageDropdown');
        this.languageOptions = document.querySelectorAll('.language-option');
        
        // Language Modal Elements
        this.languageModal = document.getElementById('languageModal');
        this.langModalBtns = document.querySelectorAll('.lang-modal-btn');
        this.isFirstOpen = true; // Track if this is the first time opening assistant
        
        // Current language setting
        this.currentLanguage = 'tr'; // 'tr' or 'en'
        this.languageConfig = {
            tr: {
                code: 'tr-TR',
                flagClass: 'fi-tr',
                placeholder: 'Mesajınızı yazın...',
                greeting: 'Merhaba! Zorlu Center\'da size nasıl yardımcı olabilirim?',
                listening: 'Dinleniyor...',
                ready: 'Hazır',
                // Response templates
                responses: {
                    locationQuestion: '{unit}, {floor}. Şu an nereye yakınsınız?',
                    didYouMean: '{unit} mı demek istediniz?',
                    multipleSuggestions: 'Birkaç seçenek buldum:',
                    categoryFound: '{category} kategorisinde {count} mağaza bulundu:',
                    categoryNotFound: 'Üzgünüm, {category} kategorisinde mağaza bulunamadı.',
                    notFound: 'Üzgünüm, "{query}" bulunamadı. Başka bir şey aramak ister misiniz?',
                    notUnderstood: 'Anlayamadım. Lütfen tekrar söyler misiniz?',
                    nearestFacility: 'En yakın {facility}, {floor}. Şu an nereye yakınsınız?',
                    routeReady: 'Tamam! {start} konumundan {destination} konumuna rota hazırlanıyor.',
                    whereAreYou: 'Şu an nereye yakınsınız?',
                    yesNo: 'Evet veya hayır ile yanıtlayabilirsiniz.',
                    selectOne: 'Birini seçebilirsiniz.',
                    floorPrefix: 'katında'
                },
                // Floor names for speech
                floors: {
                    '-3': 'Bodrum 3',
                    '-2': 'Bodrum 2',
                    '-1': 'Bodrum 1',
                    '0': 'Zemin Kat',
                    '1': '1. Kat',
                    '2': '2. Kat',
                    '3': '3. Kat',
                    '4': '4. Kat',
                    '5': '5. Kat'
                }
            },
            en: {
                code: 'en-US',
                flagClass: 'fi-gb',
                placeholder: 'Type your message...',
                greeting: 'Hello! How can I help you at Zorlu Center?',
                listening: 'Listening...',
                ready: 'Ready',
                // Response templates
                responses: {
                    locationQuestion: '{unit} is on {floor}. Where are you right now?',
                    didYouMean: 'Did you mean {unit}?',
                    multipleSuggestions: 'I found a few options:',
                    categoryFound: 'Found {count} stores in {category}:',
                    categoryNotFound: 'Sorry, no stores found in {category} category.',
                    notFound: 'Sorry, "{query}" was not found. Would you like to search for something else?',
                    notUnderstood: 'I didn\'t understand. Could you please repeat?',
                    nearestFacility: 'The nearest {facility} is on {floor}. Where are you right now?',
                    routeReady: 'Alright! Preparing route from {start} to {destination}.',
                    whereAreYou: 'Where are you right now?',
                    yesNo: 'You can answer yes or no.',
                    selectOne: 'You can select one.',
                    floorPrefix: ''
                },
                // Floor names for speech
                floors: {
                    '-3': 'Basement 3',
                    '-2': 'Basement 2',
                    '-1': 'Basement 1',
                    '0': 'Ground Floor',
                    '1': '1st Floor',
                    '2': '2nd Floor',
                    '3': '3rd Floor',
                    '4': '4th Floor',
                    '5': '5th Floor'
                }
            }
        };
        
        // Chat history messages
        this.chatMessages = [];
        
        // Alias for compatibility
        this.assistantSection = this.assistantPanel;
        
        // Legacy elements (for compatibility)
        this.transcriptBox = { classList: { add: () => {}, remove: () => {} } };
        this.transcriptText = { textContent: '' };
        this.responseBox = { classList: { add: () => {}, remove: () => {} } };
        this.responseText = { textContent: '' };

        // Speech Recognition
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.isListening = false;
        this.isSpeaking = false;

        // Fuse.js for fuzzy search
        this.fuse = null;
        this.patternFuse = null;

        // Command patterns for intent recognition
        this.commandPatterns = [
            { pattern: 'nerede', intent: 'location', keywords: ['nerede', 'nereye', 'nerdeki', 'neresi'] },
            { pattern: 'nasıl giderim', intent: 'navigation', keywords: ['nasıl giderim', 'nasıl gidebilirim', 'yol tarifi', 'rota', 'navigasyon'] },
            { pattern: 'bul', intent: 'find', keywords: ['bul', 'ara', 'bulmak istiyorum', 'arıyorum', 'göster'] },
            { pattern: 'götür', intent: 'navigate', keywords: ['götür', 'git', 'gidelim', 'gitmek istiyorum', 'yönlendir'] },
            { pattern: 'en yakın', intent: 'nearest', keywords: ['en yakın', 'yakınında', 'yakındaki', 'yanında'] },
            { pattern: 'hangi kat', intent: 'floor_info', keywords: ['hangi kat', 'hangi katta', 'kaçıncı kat', 'kat'] },
            { pattern: 'telefon', intent: 'phone', keywords: ['telefon', 'numara', 'numarası', 'ara', 'iletişim'] },
            { pattern: 'var mı', intent: 'exists', keywords: ['var mı', 'varmı', 'mevcut mu', 'bulunuyor mu'] }
        ];

        // Common facility patterns
        this.facilityPatterns = {
            'tuvalet': ['tuvalet', 'wc', 'lavabo', 'banyo', 'toilet'],
            'asansör': ['asansör', 'elevator', 'lift'],
            'merdiven': ['merdiven', 'yürüyen merdiven', 'escalator'],
            'otopark': ['otopark', 'park', 'araç', 'parking'],
            'atm': ['atm', 'bankamatik', 'para çekme'],
            'danışma': ['danışma', 'info', 'information', 'yardım'],
            'giriş': ['giriş', 'çıkış', 'kapı', 'entrance', 'exit']
        };

        // ========================================
        // Conversation State (Diyalog Durumu)
        // ========================================
        this.conversationState = {
            mode: 'idle', 
            // Modes: idle, waiting_confirmation, waiting_selection, 
            //        waiting_category_selection, waiting_start_location, waiting_route_confirm
            pendingUnit: null, // Onay bekleyen mağaza
            pendingSuggestions: [], // Öneri listesi
            lastIntent: null, // Son intent
            lastQuery: null, // Son sorgu
            destination: null, // Hedef mağaza (rotalama için)
            startLocation: null, // Başlangıç noktası (rotalama için)
            currentCategory: null // Seçilen kategori
        };

        // Confirmation patterns (Onay kalıpları) - Bilingual
        this.confirmPatterns = {
            yes: ['evet', 'doğru', 'tamam', 'o', 'aynen', 'onu', 'onu istiyorum', 'o mağaza', 'yes', 'ok', 'olur', 'tamam o', 'evet o', 'başlat', 'başlasın', 'yeah', 'yep', 'sure', 'correct', 'right', 'that one', 'start'],
            no: ['hayır', 'değil', 'yok', 'olmadı', 'başka', 'no', 'yanlış', 'o değil', 'hayır o değil', 'iptal', 'vazgeç', 'nope', 'wrong', 'not that', 'cancel', 'none'],
            correction: ['dedim', 'istiyorum', 'demek istedim', 'aslında', 'şey değil', 'i said', 'i meant', 'actually', 'not that']
        };

        // Category patterns (Kategori kalıpları)
        // Keywords fuzzy match için, categories verideki gerçek kategori isimleri
        this.categoryPatterns = {
            'yeme_icme': {
                categories: ['Restoran & Cafe', 'Fast Food', 'restaurant_cafe', 'Lokum & Şekerleme'],
                keywords: ['yemek', 'yiyecek', 'restoran', 'kafe', 'kahve', 'burger', 'pizza', 'döner', 
                          'açım', 'karnım', 'yemek yemek', 'bir şeyler yemek', 'yiyebileceğim', 
                          'içecek', 'atıştırmalık', 'tatlı', 'pasta', 'food', 'eat', 'restaurant', 
                          'cafe', 'yeme', 'içme', 'yiyecek içecek', 'acıktım', 'lokanta', 'fast food',
                          'hungry', 'dining', 'lunch', 'dinner', 'breakfast', 'snack', 'coffee'],
                displayName: 'Yeme & İçme',
                displayNameEn: 'Food & Drinks'
            },
            'giyim': {
                categories: ['Giyim'],
                keywords: ['giyim', 'kıyafet', 'elbise', 'gömlek', 'pantolon', 'tişört', 'mont', 'ceket',
                          'giysi', 'moda', 'kıyafet almak', 'giyinmek', 'fashion', 'clothes', 'üst', 'alt',
                          'clothing', 'dress', 'shirt', 'pants', 'jacket', 'wear'],
                displayName: 'Giyim',
                displayNameEn: 'Clothing'
            },
            'ayakkabi_canta': {
                categories: ['Ayakkabı & Çanta'],
                keywords: ['ayakkabı', 'çanta', 'bot', 'sneaker', 'topuklu', 'spor ayakkabı', 
                          'el çantası', 'sırt çantası', 'shoes', 'bags', 'terlik', 'sandalet',
                          'footwear', 'handbag', 'backpack', 'purse'],
                displayName: 'Ayakkabı & Çanta',
                displayNameEn: 'Shoes & Bags'
            },
            'aksesuar_mucevher': {
                categories: ['Aksesuar & Mücevher'],
                keywords: ['takı', 'mücevher', 'altın', 'gümüş', 'yüzük', 'kolye', 'bilezik', 'küpe',
                          'saat', 'pırlanta', 'jewelry', 'gold', 'silver', 'watch', 'aksesuar',
                          'accessories', 'ring', 'necklace', 'bracelet', 'earring'],
                displayName: 'Aksesuar & Mücevher',
                displayNameEn: 'Accessories & Jewelry'
            },
            'kozmetik': {
                categories: ['Kozmetik & Sağlık'],
                keywords: ['kozmetik', 'makyaj', 'parfüm', 'cilt', 'bakım', 'güzellik', 'krem', 
                          'ruj', 'fondöten', 'sağlık', 'eczane', 'vitamin', 'cosmetic', 'beauty', 
                          'makeup', 'cilt bakım', 'saç bakım', 'şampuan', 'skincare', 'perfume',
                          'lipstick', 'health', 'pharmacy'],
                displayName: 'Kozmetik & Sağlık',
                displayNameEn: 'Cosmetics & Health'
            },
            'elektronik': {
                categories: ['Elektronik'],
                keywords: ['elektronik', 'telefon', 'bilgisayar', 'laptop', 'tablet', 'kulaklık', 
                          'şarj', 'kablo', 'teknoloji', 'tech', 'phone', 'computer', 'electronic',
                          'televizyon', 'tv', 'hoparlör', 'akıllı saat', 'airpods', 'gadget',
                          'headphones', 'charger', 'speaker', 'smart watch'],
                displayName: 'Elektronik',
                displayNameEn: 'Electronics'
            },
            'kultur_eglence': {
                categories: ['Kültür & Eğlence', 'Kültür & Eğlence, Çocuk'],
                keywords: ['kitap', 'müzik', 'film', 'sinema', 'oyun', 'eğlence', 'hobi', 
                          'kültür', 'sanat', 'galeri', 'book', 'music', 'cinema', 'entertainment',
                          'konser', 'tiyatro', 'sergi', 'game', 'movie', 'art', 'concert'],
                displayName: 'Kültür & Eğlence',
                displayNameEn: 'Culture & Entertainment'
            },
            'ev_dekorasyon': {
                categories: ['Ev & Dekorasyon'],
                keywords: ['ev', 'mobilya', 'dekorasyon', 'mutfak', 'banyo', 'yatak', 'perde',
                          'halı', 'aydınlatma', 'home', 'furniture', 'decoration', 'ev eşyası',
                          'masa', 'sandalye', 'koltuk', 'nevresim', 'havlu', 'kitchen', 'bedroom',
                          'living room', 'curtain', 'carpet', 'lighting'],
                displayName: 'Ev & Dekorasyon',
                displayNameEn: 'Home & Decor'
            },
            'cocuk': {
                categories: ['Çocuk'],
                keywords: ['çocuk', 'bebek', 'oyuncak', 'kids', 'baby', 'children', 'çocuk giyim',
                          'bebek arabası', 'mama', 'emzik', 'çocuk ayakkabı', 'toys', 'stroller'],
                displayName: 'Çocuk',
                displayNameEn: 'Kids'
            },
            'spor': {
                categories: ['Spor'],
                keywords: ['spor', 'fitness', 'gym', 'koşu', 'yoga', 'pilates', 'sports',
                          'spor giyim', 'spor ayakkabı', 'egzersiz', 'antrenman', 'workout',
                          'running', 'athletic', 'exercise'],
                displayName: 'Spor',
                displayNameEn: 'Sports'
            },
            'hizmet': {
                categories: ['Hizmet Mağazaları', 'Hizmetler'],
                keywords: ['terzi', 'tamir', 'temizlik', 'kuru temizleme', 'ayakkabı tamiri',
                          'saat tamiri', 'anahtar', 'hizmet', 'service', 'repair', 'tadilat',
                          'lostra', 'ütü', 'onarım', 'tailor', 'dry cleaning', 'key', 'locksmith'],
                displayName: 'Hizmet Mağazaları',
                displayNameEn: 'Services'
            },
            'market': {
                categories: ['Market'],
                keywords: ['market', 'süpermarket', 'grocery', 'alışveriş', 'gıda', 'manav',
                          'kasap', 'şarküteri', 'bakkal'],
                displayName: 'Market'
            }
        };

        // Location phrases (Konum belirtme kalıpları)
        this.locationPhrases = [
            'yanındayım', 'yakınındayım', 'önündeyim', 'karşısındayım', 'yanında', 
            'yakınında', 'önünde', 'karşısında', 'tarafındayım', 'civarındayım',
            'oradayım', 'burdayım', 'buradayım', 'şu an', 'şuan'
        ];

        this.init();
    }

    init() {
        this.initFuseSearch();
        this.initSpeechRecognition();
        this.setupInfiniteScroll();
        this.bindEvents();
        // Set initial language (this also updates status)
        this.setLanguage(this.currentLanguage);
    }
    
    /**
     * Setup infinite scroll for suggestion chips by duplicating them
     */
    setupInfiniteScroll() {
        const container = document.getElementById('quickSuggestions');
        const wrapper = document.querySelector('.quick-suggestions-wrapper');
        if (!container || !wrapper) return;
        
        // Clone all chips and append for seamless loop
        const chips = container.querySelectorAll('.suggestion-chip');
        chips.forEach(chip => {
            const clone = chip.cloneNode(true);
            container.appendChild(clone);
        });
        
        // Re-select all chips including clones for event binding
        this.suggestionChips = document.querySelectorAll('.suggestion-chip');
        
        // Drag scroll support
        let isDown = false;
        let startX;
        let scrollLeft;
        
        wrapper.addEventListener('mousedown', (e) => {
            isDown = true;
            container.classList.add('paused');
            startX = e.pageX - wrapper.offsetLeft;
            scrollLeft = wrapper.scrollLeft;
        });
        
        wrapper.addEventListener('mouseleave', () => {
            isDown = false;
        });
        
        wrapper.addEventListener('mouseup', () => {
            isDown = false;
            // Resume animation after a delay
            setTimeout(() => {
                if (!isDown) container.classList.remove('paused');
            }, 2000);
        });
        
        wrapper.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - wrapper.offsetLeft;
            const walk = (x - startX) * 2;
            wrapper.scrollLeft = scrollLeft - walk;
        });
        
        // Touch support
        wrapper.addEventListener('touchstart', () => {
            container.classList.add('paused');
        });
        
        wrapper.addEventListener('touchend', () => {
            setTimeout(() => {
                container.classList.remove('paused');
            }, 2000);
        });
    }
    
    /**
     * Hide suggestion chips when conversation progresses
     */
    hideSuggestions() {
        if (this.quickSuggestionsWrapper) {
            this.quickSuggestionsWrapper.style.display = 'none';
        }
    }
    
    /**
     * Show suggestion chips (when conversation resets)
     */
    showSuggestions() {
        if (this.quickSuggestionsWrapper) {
            this.quickSuggestionsWrapper.style.display = 'block';
        }
    }

    // ========================================
    // Helper: Floor Name with Locative
    // ========================================
    
    getFloorName(floorNum) {
        const config = this.languageConfig[this.currentLanguage];
        return config.floors[floorNum] || (this.currentLanguage === 'en' ? `Floor ${floorNum}` : `${floorNum}. Kat`);
    }
    
    getFloorLocative(floorName) {
        if (this.currentLanguage === 'en') {
            // English: "on the Ground Floor", "on the 1st Floor"
            return `the ${floorName}`;
        }
        
        // Turkish locative
        // "Bodrum 1" → "Bodrum 1 katında"
        // "Zemin Kat" → "Zemin katta"
        // "1. Kat" → "1. katta"
        if (floorName.startsWith('Bodrum')) {
            return floorName + ' katında';
        } else if (floorName === 'Zemin Kat') {
            return 'Zemin katta';
        } else {
            // "1. Kat" → "1. katta"
            return floorName.replace('. Kat', '. katta');
        }
    }
    
    // Get localized response template
    getResponse(key) {
        return this.languageConfig[this.currentLanguage].responses[key] || '';
    }
    
    // Format response with placeholders
    formatResponse(key, params = {}) {
        let template = this.getResponse(key);
        for (const [param, value] of Object.entries(params)) {
            template = template.replace(`{${param}}`, value);
        }
        return template;
    }

    // ========================================
    // Fuse.js Initialization
    // ========================================

    initFuseSearch() {
        const fuseOptions = {
            keys: [
                { name: 'title', weight: 0.5 },
                { name: 'description', weight: 0.3 },
                { name: 'category', weight: 0.2 }
            ],
            threshold: 0.4,
            distance: 100,
            includeScore: true,
            minMatchCharLength: 2
        };

        this.fuse = new Fuse(UNITS_DATA, fuseOptions);

        // Pattern matching fuse
        const patternData = this.commandPatterns.flatMap(p => 
            p.keywords.map(k => ({ keyword: k, intent: p.intent }))
        );
        
        this.patternFuse = new Fuse(patternData, {
            keys: ['keyword'],
            threshold: 0.3,
            includeScore: true
        });
    }

    // ========================================
    // Speech Recognition
    // ========================================

    initSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            console.warn('Speech Recognition not supported');
            this.voiceBtn.style.display = 'none';
            return;
        }

        this.recognition = new SpeechRecognition();
        this.recognition.lang = this.languageConfig[this.currentLanguage].code;
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.maxAlternatives = 3;

        this.recognition.onstart = () => {
            this.isListening = true;
            this.voiceBtn.classList.add('listening');
            this.assistantSection.classList.add('listening');
            if (this.listeningIndicator) this.listeningIndicator.classList.add('active');
            if (this.chatInputBox) this.chatInputBox.classList.add('listening');
            this.updateStatus(this.languageConfig[this.currentLanguage].listening);
        };

        this.recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }

            // Show interim text in status
            if (interimTranscript) {
                this.updateStatus(interimTranscript);
            }

            if (finalTranscript) {
                // Add user message to chat
                this.addUserMessage(finalTranscript);
                this.processVoiceCommand(finalTranscript);
            }
        };

        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            this.stopListening();
            
            let errorMessage = 'Bir hata oluştu.';
            switch (event.error) {
                case 'no-speech':
                    errorMessage = 'Ses algılanamadı. Lütfen tekrar deneyin.';
                    break;
                case 'audio-capture':
                    errorMessage = 'Mikrofon bulunamadı.';
                    break;
                case 'not-allowed':
                    errorMessage = 'Mikrofon izni verilmedi.';
                    break;
            }
            
            this.showResponse(errorMessage);
        };

        this.recognition.onend = () => {
            this.stopListening();
        };
    }

    startListening() {
        if (this.isSpeaking) {
            this.synthesis.cancel();
            this.isSpeaking = false;
        }

        if (this.recognition && !this.isListening) {
            try {
                this.recognition.start();
            } catch (e) {
                console.error('Recognition start error:', e);
            }
        }
    }

    stopListening() {
        this.isListening = false;
        this.voiceBtn.classList.remove('listening');
        this.assistantSection.classList.remove('listening');
        if (this.listeningIndicator) this.listeningIndicator.classList.remove('active');
        if (this.chatInputBox) this.chatInputBox.classList.remove('listening');
        this.updateStatus(this.languageConfig[this.currentLanguage].ready);
    }

    // ========================================
    // Command Processing
    // ========================================

    processVoiceCommand(text) {
        this.assistantSection.classList.remove('listening');
        this.assistantSection.classList.add('processing');
        this.updateStatus(this.currentLanguage === 'en' ? 'Processing...' : 'İşleniyor...');
        
        // Hide suggestions when conversation starts
        this.hideSuggestions();

        const normalizedText = this.normalizeText(text);
        console.log('Processing command:', normalizedText);
        console.log('Current state:', this.conversationState.mode);

        // Handle based on current conversation state
        switch (this.conversationState.mode) {
            case 'waiting_confirmation':
                this.handleConfirmation(normalizedText);
                return;
            
            case 'waiting_selection':
            case 'waiting_category_selection':
                this.handleSelection(normalizedText);
                return;
            
            case 'waiting_start_location':
                this.handleStartLocation(normalizedText);
                return;
            
            case 'waiting_route_confirm':
                this.handleRouteConfirmation(normalizedText);
                return;
        }

        // Normal processing - check for category search first
        const detectedCategory = this.detectCategory(normalizedText);
        if (detectedCategory) {
            console.log('Detected category:', detectedCategory);
            this.handleCategorySearch(detectedCategory, normalizedText);
            return;
        }

        // Detect intent and find unit
        const intent = this.detectIntent(normalizedText);
        console.log('Detected intent:', intent);

        // Find unit in the command
        const matchedUnit = this.findUnitInText(normalizedText);
        console.log('Matched unit:', matchedUnit);

        // Check for facility patterns
        const facility = this.detectFacility(normalizedText);
        console.log('Detected facility:', facility);

        // Store for potential follow-up
        this.conversationState.lastIntent = intent;
        this.conversationState.lastQuery = normalizedText;

        // Generate response
        setTimeout(() => {
            this.generateResponse(intent, matchedUnit, facility, normalizedText);
        }, 500);
    }

    normalizeText(text) {
        return text
            .toLowerCase()
            .replace(/[.,!?;:'"]/g, '')
            .trim();
    }

    detectIntent(text) {
        const results = this.patternFuse.search(text);
        
        if (results.length > 0 && results[0].score < 0.4) {
            return results[0].item.intent;
        }

        // Fallback pattern matching
        for (const pattern of this.commandPatterns) {
            for (const keyword of pattern.keywords) {
                if (text.includes(keyword)) {
                    return pattern.intent;
                }
            }
        }

        return 'find'; // Default intent
    }

    findUnitInText(text) {
        // Search in units data
        const results = this.fuse.search(text);
        
        if (results.length > 0 && results[0].score < 0.5) {
            return results[0].item;
        }

        // Try to extract potential unit name
        const words = text.split(' ');
        for (let i = 0; i < words.length; i++) {
            for (let j = words.length; j > i; j--) {
                const phrase = words.slice(i, j).join(' ');
                if (phrase.length > 2) {
                    const phraseResults = this.fuse.search(phrase);
                    if (phraseResults.length > 0 && phraseResults[0].score < 0.4) {
                        return phraseResults[0].item;
                    }
                }
            }
        }

        return null;
    }

    detectFacility(text) {
        for (const [facility, keywords] of Object.entries(this.facilityPatterns)) {
            for (const keyword of keywords) {
                if (text.includes(keyword)) {
                    // Search for facility in units
                    const results = this.fuse.search(facility);
                    if (results.length > 0) {
                        return { type: facility, unit: results[0].item };
                    }
                }
            }
        }
        return null;
    }

    // ========================================
    // Response Generation
    // ========================================

    generateResponse(intent, unit, facility, originalText) {
        let response = '';
        const targetUnit = unit || (facility ? facility.unit : null);

        if (targetUnit) {
            // Use speech-friendly floor name based on current language
            const floorName = this.getFloorName(targetUnit.floor);
            
            // Turkish suffix helper for proper grammar (for Turkish only)
            const floorLocative = this.getFloorLocative(floorName);
            const floorDative = this.currentLanguage === 'tr' ? TurkishSuffix.withDative(floorName) : floorName;
            
            switch (intent) {
                case 'phone':
                    if (targetUnit.phone && targetUnit.phone !== '-') {
                        response = this.currentLanguage === 'en' 
                            ? `${targetUnit.title} phone number: ${targetUnit.phone}`
                            : `${targetUnit.title} telefon numarası: ${targetUnit.phone}`;
                    } else {
                        response = this.currentLanguage === 'en'
                            ? `No phone number registered for ${targetUnit.title}.`
                            : `${targetUnit.title} için kayıtlı telefon numarası bulunmuyor.`;
                    }
                    break;
                
                case 'exists':
                    response = this.currentLanguage === 'en'
                        ? `Yes, ${targetUnit.title} is available at Zorlu Center. You can find it on ${floorLocative}.`
                        : `Evet, ${targetUnit.title} Zorlu Center'da mevcut. ${floorLocative} bulabilirsiniz.`;
                    break;
                
                case 'nearest':
                    // For nearest queries, also show the location list
                    this.askForStartLocation(targetUnit);
                    this.searchInput.value = targetUnit.title;
                    return; // Exit early, askForStartLocation handles the response
                
                case 'location':
                case 'floor_info':
                case 'find':
                case 'navigation':
                case 'navigate':
                default:
                    // Standard flow: Give location and ask for start point with location list
                    this.askForStartLocation(targetUnit);
                    // Update search input with found unit
                    this.searchInput.value = targetUnit.title;
                    return; // Exit early, askForStartLocation handles the response
            }
        } else {
            // No unit found - check for suggestions
            const suggestions = this.getSuggestions(originalText);
            
            if (suggestions.length === 1) {
                // Only one suggestion - ask for confirmation
                this.conversationState.mode = 'waiting_confirmation';
                this.conversationState.pendingUnit = suggestions[0];
                this.conversationState.pendingSuggestions = suggestions;
                
                response = this.formatResponse('didYouMean', { unit: suggestions[0].title });
            } else if (suggestions.length > 1) {
                // Multiple suggestions - ask for selection
                this.conversationState.mode = 'waiting_selection';
                this.conversationState.pendingSuggestions = suggestions;
                
                const suggestionNames = suggestions.map((s, i) => `${i + 1}. ${s.title}`).join(', ');
                response = this.currentLanguage === 'en'
                    ? `I found several results for "${originalText}": ${suggestionNames}. Which one did you mean?`
                    : `"${originalText}" için birkaç sonuç buldum: ${suggestionNames}. Hangisini demek istediniz?`;
            } else {
                // No suggestions at all
                this.resetConversationState();
                response = this.formatResponse('notFound', { query: originalText });
            }
        }

        this.showResponse(response);
        this.speak(response);

        // Update search input with found unit
        if (targetUnit) {
            this.searchInput.value = targetUnit.title;
            // Don't reset state here - we're waiting for start location
        }
    }

    // ========================================
    // Conversation State Management
    // ========================================

    resetConversationState() {
        this.conversationState = {
            mode: 'idle',
            pendingUnit: null,
            pendingSuggestions: [],
            lastIntent: this.conversationState.lastIntent,
            lastQuery: this.conversationState.lastQuery
        };
        // Show suggestions again when conversation resets
        this.showSuggestions();
    }

    /**
     * Handle confirmation response (evet/hayır)
     */
    handleConfirmation(text) {
        const normalizedText = text.toLowerCase().trim();
        
        // Check for "yes" patterns
        const isYes = this.confirmPatterns.yes.some(pattern => normalizedText.includes(pattern));
        
        // Check for "no" patterns
        const isNo = this.confirmPatterns.no.some(pattern => normalizedText.includes(pattern));
        
        // Check for correction patterns (e.g., "hayır starbucks dedim")
        const hasCorrection = this.confirmPatterns.correction.some(pattern => normalizedText.includes(pattern));
        
        if (isYes && !isNo) {
            // User confirmed
            const unit = this.conversationState.pendingUnit;
            const intent = this.conversationState.lastIntent || 'location';
            
            // Safety check - make sure we have a pending unit
            if (!unit) {
                console.error('No pending unit in confirmation state');
                this.resetConversationState();
                const response = this.currentLanguage === 'en' 
                    ? "An error occurred. Please try again."
                    : "Bir hata oluştu. Lütfen tekrar deneyin.";
                this.showResponse(response);
                this.speak(response);
                return;
            }
            
            // Always ask for start location after confirmation
            this.askForStartLocation(unit);
        } else if (isNo || hasCorrection) {
            // User rejected - try to find what they actually want
            const newSearchTerm = this.extractCorrectionTerm(normalizedText);
            
            if (newSearchTerm) {
                // Search for the corrected term
                this.resetConversationState();
                const matchedUnit = this.findUnitInText(newSearchTerm);
                const intent = this.conversationState.lastIntent || 'location';
                
                if (matchedUnit) {
                    this.generateResponse(intent, matchedUnit, null, newSearchTerm);
                } else {
                    // Try again with the new term
                    this.processVoiceCommand(newSearchTerm);
                }
            } else {
                // Just said "no" without specifying what they want
                this.resetConversationState();
                const response = this.currentLanguage === 'en'
                    ? "Okay, what would you like to search for?"
                    : "Tamam, ne aramak istediğinizi söyleyebilir misiniz?";
                this.showResponse(response);
                this.speak(response);
            }
        } else {
            // Unclear response - might be a new search
            this.resetConversationState();
            this.processVoiceCommand(text);
        }
    }

    /**
     * Handle selection from multiple suggestions
     */
    handleSelection(text) {
        const normalizedText = text.toLowerCase().trim();
        const suggestions = this.conversationState.pendingSuggestions;
        const isPendingLocationSelection = this.conversationState.pendingLocationSelection;
        
        // Check for number selection (1, 2, 3, 4, 5, bir, iki, üç, etc.)
        const numberMap = {
            '1': 0, 'bir': 0, 'birinci': 0, 'ilk': 0,
            '2': 1, 'iki': 1, 'ikinci': 1,
            '3': 2, 'üç': 2, 'üçüncü': 2,
            '4': 3, 'dört': 3, 'dördüncü': 3,
            '5': 4, 'beş': 4, 'beşinci': 4
        };
        
        let selectedIndex = -1;
        let selectedUnit = null;
        
        // Check for number selection
        for (const [key, index] of Object.entries(numberMap)) {
            if (normalizedText.includes(key) && index < suggestions.length) {
                selectedIndex = index;
                break;
            }
        }
        
        // Check if user mentioned the store name directly
        if (selectedIndex === -1) {
            for (let i = 0; i < suggestions.length; i++) {
                if (normalizedText.includes(suggestions[i].title.toLowerCase())) {
                    selectedIndex = i;
                    break;
                }
            }
        }
        
        // Check for fuzzy match
        if (selectedIndex === -1) {
            const matchedUnit = this.findUnitInText(normalizedText);
            if (matchedUnit) {
                selectedUnit = matchedUnit;
            }
        } else {
            selectedUnit = suggestions[selectedIndex];
        }
        
        if (selectedUnit) {
            // User selected a unit
            if (isPendingLocationSelection) {
                // This was a location selection for routing
                this.conversationState.pendingLocationSelection = false;
                this.conversationState.startLocation = selectedUnit;
                this.conversationState.mode = 'waiting_route_confirm';
                
                const destination = this.conversationState.destination;
                const response = `${selectedUnit.title} konumundan ${destination.title} mağazasına rotanız hazır. Yönlendirmeyi başlatmak ister misiniz?`;
                
                this.showResponse(response);
                this.speak(response);
            } else {
                // Always ask for start location after selection
                this.askForStartLocation(selectedUnit);
            }
        } else {
            // Check if it's a "none of these" response
            const isNo = this.confirmPatterns.no.some(pattern => normalizedText.includes(pattern));
            
            if (isNo) {
                this.resetConversationState();
                const response = this.currentLanguage === 'en'
                    ? "Okay, what would you like to search for?"
                    : "Tamam, ne aramak istediğinizi söyleyebilir misiniz?";
                this.showResponse(response);
                this.speak(response);
            } else {
                // Treat as a new search
                this.resetConversationState();
                this.processVoiceCommand(text);
            }
        }
    }

    /**
     * Extract the correction term from phrases like "hayır starbucks dedim"
     */
    extractCorrectionTerm(text) {
        // Remove common correction phrases
        let cleaned = text.toLowerCase();
        
        const phrasesToRemove = [
            'hayır', 'değil', 'yok', 'olmadı', 'o değil',
            'dedim', 'demek istedim', 'istiyorum', 'aslında',
            'şey değil', 'ben', 'bana'
        ];
        
        for (const phrase of phrasesToRemove) {
            cleaned = cleaned.replace(phrase, '');
        }
        
        cleaned = cleaned.trim();
        
        // If something remains, return it as the search term
        return cleaned.length > 1 ? cleaned : null;
    }

    // ========================================
    // Category Search & Navigation Flow
    // ========================================

    /**
     * Detect if user is asking about a category
     * Returns the pattern key (e.g., 'yeme_icme') if found
     */
    detectCategory(text) {
        const lowerText = text.toLowerCase();
        
        // Short words that should only match as whole words to avoid false positives
        // e.g., "ev" in "evet", "o" in "olur"
        const shortKeywords = ['ev', 'o', 'ok'];
        
        for (const [patternKey, data] of Object.entries(this.categoryPatterns)) {
            for (const keyword of data.keywords) {
                // For short keywords, require word boundary
                if (shortKeywords.includes(keyword)) {
                    const regex = new RegExp(`\\b${keyword}\\b`);
                    if (regex.test(lowerText)) {
                        return patternKey;
                    }
                } else if (lowerText.includes(keyword)) {
                    return patternKey;
                }
            }
        }
        
        return null;
    }

    /**
     * Handle category-based search
     */
    handleCategorySearch(patternKey, originalText) {
        const patternData = this.categoryPatterns[patternKey];
        if (!patternData) {
            this.resetConversationState();
            const response = this.currentLanguage === 'en'
                ? `Sorry, I couldn't find this category.`
                : `Üzgünüm, bu kategoriyi bulamadım.`;
            this.showResponse(response);
            this.speak(response);
            return;
        }

        // Find all units matching any of the categories in this pattern
        const categoryUnits = UNITS_DATA.filter(u => 
            patternData.categories.includes(u.category)
        );
        
        const categoryName = this.currentLanguage === 'en' 
            ? (patternData.displayNameEn || patternData.displayName) 
            : patternData.displayName;
        
        if (categoryUnits.length === 0) {
            const response = this.currentLanguage === 'en'
                ? `Sorry, no stores found in ${categoryName} category.`
                : `Üzgünüm, ${categoryName} kategorisinde mağaza bulunamadı.`;
            this.showResponse(response);
            this.speak(response);
            return;
        }

        // Store all units for selection
        this.conversationState.mode = 'waiting_category_selection';
        this.conversationState.pendingSuggestions = categoryUnits;
        this.conversationState.currentCategory = patternKey;
        this.conversationState.lastIntent = 'navigate';

        // Build HTML list for display
        const unitListHtml = categoryUnits.map(u => {
            const floorName = this.getFloorName(u.floor);
            return `<div class="unit-list-item" data-unit-id="${u.id}" data-unit-title="${u.title}">
                <span class="unit-name">${u.title}</span>
                <span class="unit-floor">${floorName}</span>
            </div>`;
        }).join('');

        const htmlContent = this.currentLanguage === 'en' ? `
            <div class="category-result-text">Found ${categoryUnits.length} stores in ${categoryName}:</div>
            <div class="unit-list-scroll">${unitListHtml}</div>
            <div class="category-prompt">Tap a store or say its name.</div>
        ` : `
            <div class="category-result-text">${categoryName} kategorisinde ${categoryUnits.length} mağaza bulundu:</div>
            <div class="unit-list-scroll">${unitListHtml}</div>
            <div class="category-prompt">Gitmek istediğiniz mağazaya dokunun veya adını söyleyin.</div>
        `;

        // Short voice response (don't list all)
        const voiceResponse = this.currentLanguage === 'en'
            ? `Found ${categoryUnits.length} stores in ${categoryName}. You can select one from the list or say the store name.`
            : `${categoryName} kategorisinde ${categoryUnits.length} mağaza bulundu. Listeden birini seçebilir veya mağaza adını söyleyebilirsiniz.`;

        this.assistantSection.classList.remove('processing');
        this.addAssistantMessage(voiceResponse, htmlContent);
        this.updateStatus(this.languageConfig[this.currentLanguage].ready);
        this.speak(voiceResponse);
    }

    /**
     * Handle unit selection from list click
     */
    handleUnitSelection(unitId, unitTitle) {
        const unit = UNITS_DATA.find(u => u.id === unitId) || 
                     this.conversationState.pendingSuggestions?.find(u => u.id === unitId);
        
        if (unit) {
            this.addUserMessage(unit.title);
            this.askForStartLocation(unit);
        }
    }

    /**
     * Handle facility search (toilet, ATM, entrance)
     * Finds the nearest facility and offers navigation
     */
    handleFacilitySearch(facilityType) {
        const facilityNames = {
            tr: { 'tuvalet': 'tuvalet', 'atm': 'ATM', 'giris': 'giriş' },
            en: { 'tuvalet': 'restroom', 'atm': 'ATM', 'giris': 'entrance' }
        };
        
        // Check if we have facilities data
        if (typeof FACILITIES_DATA !== 'undefined' && FACILITIES_DATA[facilityType]) {
            const facilities = FACILITIES_DATA[facilityType];
            if (facilities.length > 0) {
                // For now, pick a random one as "nearest" (in real app, would use actual location)
                // TODO: Integrate with actual location to find truly nearest
                const nearestFacility = facilities[Math.floor(Math.random() * facilities.length)];
                const floorName = this.getFloorName(nearestFacility.floor);
                const floorLocative = this.getFloorLocative(floorName);
                const facilityName = facilityNames[this.currentLanguage][facilityType] || facilityType;
                
                // Set as destination for routing
                this.conversationState.destination = nearestFacility;
                this.conversationState.mode = 'waiting_route_confirm';
                
                let response;
                if (this.currentLanguage === 'en') {
                    if (facilityType === 'atm' && nearestFacility.bank) {
                        response = `The nearest ATM is on ${floorLocative}, ${nearestFacility.bank}. Would you like directions?`;
                    } else if (facilityType === 'giris') {
                        response = `The nearest ${nearestFacility.title} is on ${floorLocative}. Would you like directions?`;
                    } else {
                        response = `The nearest ${facilityName} is on ${floorLocative}. Would you like directions?`;
                    }
                } else {
                    if (facilityType === 'atm' && nearestFacility.bank) {
                        response = `En yakın ATM ${floorLocative}, ${nearestFacility.bank}. Yönlendirme başlatılsın mı?`;
                    } else if (facilityType === 'giris') {
                        response = `En yakın ${nearestFacility.title} ${floorLocative}. Yönlendirme başlatılsın mı?`;
                    } else {
                        response = `En yakın ${facilityName} ${floorLocative}. Yönlendirme başlatılsın mı?`;
                    }
                }
                
                this.showResponse(response);
                this.speak(response);
                return;
            }
        }
        
        // No facilities data - inform user
        const facilityName = facilityNames[this.currentLanguage][facilityType] || facilityType;
        const response = this.currentLanguage === 'en'
            ? `Sorry, ${facilityName} information is not available right now. How else can I help you?`
            : `Üzgünüm, şu an ${facilityName} bilgisi mevcut değil. Başka nasıl yardımcı olabilirim?`;
        this.showResponse(response);
        this.speak(response);
    }

    /**
     * Handle start location input
     */
    handleStartLocation(text) {
        const normalizedText = this.normalizeText(text);
        
        // Try to find a location/store in the text
        const matchedUnit = this.findUnitInText(normalizedText);
        
        if (matchedUnit) {
            this.conversationState.startLocation = matchedUnit;
            this.conversationState.mode = 'waiting_route_confirm';
            
            const destination = this.conversationState.destination;
            const response = this.currentLanguage === 'en'
                ? `Your route from ${matchedUnit.title} to ${destination.title} is ready. Would you like to start navigation?`
                : `${matchedUnit.title} konumundan ${destination.title} mağazasına rotanız hazır. Yönlendirmeyi başlatmak ister misiniz?`;
            
            // Add action buttons
            const buttonsHTML = this.createRouteConfirmButtons();
            const fullHTML = `${response}${buttonsHTML}`;
            
            this.addAssistantMessage(response, fullHTML);
            this.speak(response);
        } else {
            // Couldn't find the location
            const suggestions = this.getSuggestions(normalizedText);
            
            if (suggestions.length > 0) {
                this.conversationState.pendingSuggestions = suggestions;
                this.conversationState.mode = 'waiting_selection';
                // Keep waiting_start_location context
                this.conversationState.pendingLocationSelection = true;
                
                const response = this.formatResponse('didYouMean', { unit: suggestions[0].title });
                this.showResponse(response);
                this.speak(response);
            } else {
                const response = this.currentLanguage === 'en'
                    ? `I couldn't understand the location. Please tell me a store name near you. For example: "I'm near Zara"`
                    : `Konumu anlayamadım. Lütfen yakınınızdaki bir mağaza adı söyleyin. Örneğin: "Zara'nın yanındayım"`;
                this.showResponse(response);
                this.speak(response);
            }
        }
    }

    /**
     * Handle route confirmation
     */
    handleRouteConfirmation(text) {
        const normalizedText = text.toLowerCase().trim();
        
        const isYes = this.confirmPatterns.yes.some(pattern => normalizedText.includes(pattern));
        const isNo = this.confirmPatterns.no.some(pattern => normalizedText.includes(pattern));
        
        if (isYes) {
            const start = this.conversationState.startLocation;
            const dest = this.conversationState.destination;
            
            // Prepare route data (this would be sent to the navigation system)
            const routeData = {
                from: {
                    id: start.id,
                    title: start.title,
                    floor: start.floor
                },
                to: {
                    id: dest.id,
                    title: dest.title,
                    floor: dest.floor
                }
            };
            
            console.log('Route data ready:', routeData);
            
            // Trigger custom event for the main app to handle
            const routeEvent = new CustomEvent('routeReady', { detail: routeData });
            window.dispatchEvent(routeEvent);
            
            const response = this.currentLanguage === 'en'
                ? `Starting navigation. Preparing directions from ${start.title} to ${dest.title}.`
                : `Yönlendirme başlatılıyor. ${start.title} konumundan ${dest.title} mağazasına yol tarifi hazırlanıyor.`;
            this.showResponse(response);
            this.speak(response);
            
            // Reset state
            this.resetConversationState();
            
        } else if (isNo) {
            this.resetConversationState();
            const response = this.currentLanguage === 'en'
                ? `Okay, navigation cancelled. How else can I help you?`
                : `Tamam, yönlendirme iptal edildi. Size başka nasıl yardımcı olabilirim?`;
            this.showResponse(response);
            this.speak(response);
        } else {
            // Unclear response
            const response = this.currentLanguage === 'en'
                ? `Would you like to start navigation? You can say yes or no.`
                : `Yönlendirmeyi başlatmak istiyor musunuz? Evet veya hayır diyebilirsiniz.`;
            this.showResponse(response);
            this.speak(response);
        }
    }

    /**
     * Ask for start location after destination is selected
     */
    askForStartLocation(destination) {
        this.conversationState.destination = destination;
        this.conversationState.mode = 'waiting_start_location';
        
        const floorName = this.getFloorName(destination.floor);
        const floorLocative = this.getFloorLocative(floorName);
        
        const response = this.formatResponse('locationQuestion', {
            unit: destination.title,
            floor: floorLocative
        });
        
        // Create all units list grouped by floor
        const allLocationsHTML = this.createAllLocationsHTML(destination);
        
        const fullHTML = `${response}${allLocationsHTML}`;
        
        this.addAssistantMessage(response, fullHTML);
        this.speak(response);
    }
    
    /**
     * Create HTML for all locations list (scrollable, grouped by floor)
     */
    createAllLocationsHTML(excludeUnit) {
        // Group units by floor - normalize floor values to strings
        const floorGroups = {};
        
        const normalizeFloor = (floor) => {
            if (floor === null || floor === undefined || floor === '') return '0';
            return String(floor);
        };
        
        // Add all units first
        UNITS_DATA.forEach(unit => {
            // Skip the destination unit
            if (excludeUnit && unit.title === excludeUnit.title) return;
            
            const floor = normalizeFloor(unit.floor);
            if (!floorGroups[floor]) floorGroups[floor] = [];
            floorGroups[floor].push({
                id: unit.id || unit.title,
                title: unit.title,
                floor: floor,
                isEntrance: false
            });
        });
        
        // Add entrances at the beginning of each floor group
        if (typeof FACILITIES_DATA !== 'undefined' && FACILITIES_DATA.giris) {
            FACILITIES_DATA.giris.forEach(entrance => {
                const floor = normalizeFloor(entrance.floor);
                if (!floorGroups[floor]) floorGroups[floor] = [];
                // Add entrance at the beginning of the floor group
                floorGroups[floor].unshift({
                    id: entrance.id || entrance.title,
                    title: entrance.title,
                    floor: floor,
                    isEntrance: true
                });
            });
        }
        
        // Sort floors numerically
        const sortedFloors = Object.keys(floorGroups).sort((a, b) => {
            return parseInt(a) - parseInt(b);
        });
        
        let html = `<div class="location-selector-container">`;
        html += `<div class="location-list-scroll">`;
        
        sortedFloors.forEach(floor => {
            const floorName = this.getFloorName(floor);
            html += `<div class="location-floor-group">`;
            html += `<div class="location-floor-header">${floorName}</div>`;
            html += `<div class="location-floor-items">`;
            
            floorGroups[floor].forEach(loc => {
                html += `<button class="starting-location-chip${loc.isEntrance ? ' entrance' : ''}" 
                    data-location-id="${loc.id}" 
                    data-location-title="${loc.title}"
                    data-location-floor="${loc.floor}">${loc.title}</button>`;
            });
            
            html += `</div></div>`;
        });
        
        html += `</div></div>`;
        return html;
    }
    
    /**
     * Handle starting location chip click
     */
    handleStartingLocationClick(locationTitle, locationFloor) {
        // Create a mock unit object for the selected location
        const matchedUnit = {
            title: locationTitle,
            floor: locationFloor
        };
        
        this.addUserMessage(locationTitle);
        
        this.conversationState.startLocation = matchedUnit;
        this.conversationState.mode = 'waiting_route_confirm';
        
        const destination = this.conversationState.destination;
        const response = this.currentLanguage === 'en'
            ? `Your route from ${matchedUnit.title} to ${destination.title} is ready. Would you like to start navigation?`
            : `${matchedUnit.title} konumundan ${destination.title} mağazasına rotanız hazır. Yönlendirmeyi başlatmak ister misiniz?`;
        
        // Add action buttons
        const buttonsHTML = this.createRouteConfirmButtons();
        const fullHTML = `${response}${buttonsHTML}`;
        
        this.addAssistantMessage(response, fullHTML);
        this.speak(response);
    }
    
    /**
     * Create HTML for route confirmation buttons
     */
    createRouteConfirmButtons() {
        const yesLabel = this.currentLanguage === 'en' ? 'Yes, start' : 'Evet, başlat';
        const cancelLabel = this.currentLanguage === 'en' ? 'I changed my mind' : 'Fikrimi değiştirdim';
        
        return `
            <div class="chat-action-buttons">
                <button class="chat-action-btn primary" data-action="confirm-route">${yesLabel}</button>
                <button class="chat-action-btn secondary" data-action="cancel-route">${cancelLabel}</button>
            </div>
        `;
    }
    
    /**
     * Handle route confirmation button click
     */
    handleRouteConfirmClick(confirmed) {
        if (confirmed) {
            const start = this.conversationState.startLocation;
            const dest = this.conversationState.destination;
            
            const response = this.currentLanguage === 'en'
                ? `Great! Navigation from ${start.title} to ${dest.title} is starting. Follow the route on the map.`
                : `Harika! ${start.title} konumundan ${dest.title} konumuna yönlendirme başlatılıyor. Haritadaki rotayı takip edin.`;
            
            this.addAssistantMessage(response);
            this.speak(response);
            
            // Reset conversation state
            this.resetConversationState();
            
            // Here you would trigger the actual navigation
            console.log('Starting navigation:', { from: start, to: dest });
        } else {
            const response = this.currentLanguage === 'en'
                ? 'No problem! What else would you like to search for?'
                : 'Sorun değil! Başka ne aramak istersiniz?';
            
            this.addAssistantMessage(response);
            this.speak(response);
            
            // Reset conversation state
            this.resetConversationState();
        }
    }

    getSuggestions(text) {
        const results = this.fuse.search(text);
        return results.slice(0, 3).map(r => r.item);
    }

    // ========================================
    // Chat Message Functions
    // ========================================

    addUserMessage(text) {
        const message = {
            type: 'user',
            text: text,
            time: new Date()
        };
        this.chatMessages.push(message);
        this.renderChatMessage(message);
        this.scrollChatToBottom();
    }

    addAssistantMessage(text, html = null) {
        const message = {
            type: 'assistant',
            text: text,
            html: html, // Optional HTML content (for lists, etc.)
            time: new Date()
        };
        this.chatMessages.push(message);
        this.renderChatMessage(message);
        this.scrollChatToBottom();
    }

    renderChatMessage(message) {
        const messageEl = document.createElement('div');
        messageEl.className = `chat-message ${message.type}`;
        
        const timeStr = message.time.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
        
        if (message.type === 'assistant') {
            const content = message.html || message.text;
            messageEl.innerHTML = `
                <div class="message-avatar">
                    <img src="assets/icons/inmapper.png" alt="InMapper">
                </div>
                <div class="message-bubble">
                    <div class="message-text">${content}</div>
                    <div class="message-time">${timeStr}</div>
                </div>
            `;
        } else {
            messageEl.innerHTML = `
                <div class="message-bubble">
                    <div class="message-text">${message.text}</div>
                    <div class="message-time">${timeStr}</div>
                </div>
            `;
        }
        
        this.chatHistory.appendChild(messageEl);
        
        // Bind click events for unit items
        messageEl.querySelectorAll('.unit-list-item').forEach(item => {
            item.addEventListener('click', () => {
                const unitId = item.dataset.unitId;
                const unitTitle = item.dataset.unitTitle;
                this.handleUnitSelection(unitId, unitTitle);
            });
        });
        
        // Bind click events for starting location chips
        messageEl.querySelectorAll('.starting-location-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const locationTitle = chip.dataset.locationTitle;
                const locationFloor = chip.dataset.locationFloor;
                this.handleStartingLocationClick(locationTitle, locationFloor);
            });
        });
        
        // Bind click events for action buttons
        messageEl.querySelectorAll('.chat-action-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                if (action === 'confirm-route') {
                    this.handleRouteConfirmClick(true);
                } else if (action === 'cancel-route') {
                    this.handleRouteConfirmClick(false);
                }
            });
        });
    }

    scrollChatToBottom() {
        this.chatHistory.scrollTop = this.chatHistory.scrollHeight;
    }

    clearChatHistory() {
        this.chatMessages = [];
        this.chatHistory.innerHTML = '';
    }

    showGreeting() {
        const greetings = {
            tr: [
                "Merhaba! Zorlu Center'da size nasıl yardımcı olabilirim?",
                "Hoş geldiniz! Size nasıl yardımcı olabilirim?",
                "Merhaba! Bugün size nasıl yardımcı olabilirim?"
            ],
            en: [
                "Hello! How can I help you at Zorlu Center?",
                "Welcome! How can I assist you?",
                "Hi! What can I help you find today?"
            ]
        };
        const langGreetings = greetings[this.currentLanguage] || greetings.tr;
        const greeting = langGreetings[Math.floor(Math.random() * langGreetings.length)];
        this.addAssistantMessage(greeting);
        this.speak(greeting);
    }

    showResponse(text) {
        this.assistantSection.classList.remove('processing');
        this.addAssistantMessage(text);
        this.updateStatus('Hazır');
    }

    // Show user's spoken text
    showUserInput(text) {
        this.addUserMessage(text);
    }

    // ========================================
    // Text-to-Speech
    // ========================================

    /**
     * Speak text with appropriate voice based on current language
     * For Turkish: Converts foreign brand names to phonetic pronunciation
     * For English: Uses native English voice
     */
    speak(text) {
        if (!this.synthesis) return;

        // Cancel any ongoing speech
        this.synthesis.cancel();

        const voices = this.synthesis.getVoices();
        const config = this.languageConfig[this.currentLanguage];
        
        let finalText = text;
        let selectedVoice = null;
        
        if (this.currentLanguage === 'tr') {
            // Convert foreign brand names to Turkish phonetic pronunciation
            finalText = PhoneticDictionary.convert(text);
            // Find Turkish voice
            selectedVoice = voices.find(v => v.lang.startsWith('tr')) || voices[0];
        } else {
            // For English, use native pronunciation
            // Find English voice (prefer en-US or en-GB)
            selectedVoice = voices.find(v => v.lang === 'en-US') ||
                           voices.find(v => v.lang === 'en-GB') ||
                           voices.find(v => v.lang.startsWith('en')) ||
                           voices[0];
        }
        
        console.log('Language:', this.currentLanguage);
        console.log('Original:', text);
        console.log('Final:', finalText);
        console.log('Voice:', selectedVoice?.name);

        const utterance = new SpeechSynthesisUtterance(finalText);
        utterance.lang = config.code;
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;

        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }

        const speakingText = this.currentLanguage === 'en' ? 'Speaking...' : 'Konuşuyor...';
        
        utterance.onstart = () => {
            this.isSpeaking = true;
            this.assistantSection.classList.add('speaking');
            this.updateStatus(speakingText);
        };

        utterance.onend = () => {
            this.isSpeaking = false;
            this.assistantSection.classList.remove('speaking');
            this.updateStatus(config.ready);
        };

        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event);
            this.isSpeaking = false;
            this.assistantSection.classList.remove('speaking');
        };

        this.synthesis.speak(utterance);
    }

    // ========================================
    // Text Search
    // ========================================

    performSearch(query) {
        if (!query || query.length < 2) {
            this.hideSearchResults();
            return;
        }

        const results = this.fuse.search(query);
        this.displaySearchResults(results.slice(0, 10));
    }

    displaySearchResults(results) {
        if (results.length === 0) {
            this.searchResults.innerHTML = '<div class="no-results">Sonuç bulunamadı</div>';
            this.searchResults.classList.add('active');
            return;
        }

        const html = results.map(result => {
            const unit = result.item;
            const floorName = FLOOR_NAMES[unit.floor] || `${unit.floor}. Kat`;
            const categoryIcon = CATEGORY_ICONS[unit.category] || CATEGORY_ICONS.default;
            
            return `
                <div class="result-item" data-id="${unit.id}" data-title="${unit.title}">
                    <div class="result-icon">
                        ${unit.logo 
                            ? `<img src="${unit.logo}" alt="${unit.title}" onerror="this.parentElement.innerHTML='<svg viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'2\\'><path d=\\'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z\\'/><circle cx=\\'12\\' cy=\\'10\\' r=\\'3\\'/></svg>'">` 
                            : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`
                        }
                    </div>
                    <div class="result-info">
                        <div class="result-title">${unit.title}</div>
                        <div class="result-meta">
                            <span class="result-floor">📍 ${floorName}</span>
                            ${unit.category ? `<span class="result-category">${categoryIcon} ${unit.category}</span>` : ''}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        this.searchResults.innerHTML = html;
        this.searchResults.classList.add('active');
    }

    hideSearchResults() {
        this.searchResults.classList.remove('active');
    }

    selectResult(unit) {
        this.searchInput.value = unit.title;
        this.hideSearchResults();
        
        // Open assistant panel and show response
        this.openAssistantPanel();
        
        // Show assistant response for selected unit - ask for start location
        const floorName = this.getFloorName(unit.floor);
        const floorLocative = this.getFloorLocative(floorName);
        const response = this.formatResponse('locationQuestion', {
            unit: unit.title,
            floor: floorLocative
        });
        
        // Set destination for start location flow
        this.conversationState.destination = unit;
        this.conversationState.mode = 'waiting_start_location';
        
        this.transcriptBox.classList.remove('active');
        this.showResponse(response);
        this.speak(response);
    }

    // ========================================
    // Language Management
    // ========================================

    setLanguage(lang) {
        if (!this.languageConfig[lang]) return;
        
        this.currentLanguage = lang;
        const config = this.languageConfig[lang];
        
        // Update speech recognition language
        if (this.recognition) {
            this.recognition.lang = config.code;
        }
        
        // Update flag icon (using flag-icons library)
        if (this.languageBtn) {
            const flagEl = this.languageBtn.querySelector('.lang-flag');
            if (flagEl) {
                // Remove old flag class and add new one
                flagEl.className = `fi ${config.flagClass} lang-flag`;
            }
        }
        
        // Update placeholder text
        if (this.chatInput) {
            this.chatInput.placeholder = config.placeholder;
        }
        
        // Update selected state on options
        this.languageOptions.forEach(option => {
            if (option.dataset.lang === lang) {
                option.classList.add('selected');
            } else {
                option.classList.remove('selected');
            }
        });
        
        // Update suggestion chips
        this.suggestionChips.forEach(chip => {
            const chipText = chip.querySelector('.chip-text');
            if (chipText) {
                const text = chipText.dataset[lang];
                if (text) {
                    chipText.textContent = text;
                }
            }
        });
        
        // Update status text
        if (!this.isListening) {
            this.updateStatus(config.ready);
        }
        
        console.log(`Language set to: ${lang} (${config.code})`);
    }

    // ========================================
    // Event Binding
    // ========================================

    bindEvents() {
        // Assistant button click - toggles assistant panel
        this.assistantBtn.addEventListener('click', () => {
            if (this.bottomSheet.classList.contains('assistant-active')) {
                this.closeAssistantPanel();
            } else {
                this.openAssistantPanel();
            }
        });

        // Voice button click (inside assistant panel)
        this.voiceBtn.addEventListener('click', () => {
            if (this.isListening) {
                this.recognition.stop();
            } else {
                this.startListening();
            }
        });

        // Language selector events
        if (this.languageBtn) {
            this.languageBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.languageSelector.classList.toggle('open');
            });
        }

        // Language option selection
        this.languageOptions.forEach(option => {
            option.addEventListener('click', () => {
                const lang = option.dataset.lang;
                this.setLanguage(lang);
                this.languageSelector.classList.remove('open');
            });
        });
        
        // Language modal button clicks
        this.langModalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.dataset.lang;
                this.selectLanguageFromModal(lang);
            });
        });

        // Close language dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (this.languageSelector && !this.languageSelector.contains(e.target)) {
                this.languageSelector.classList.remove('open');
            }
        });

        // Chat input - Enter key to send text message
        if (this.chatInput) {
            this.chatInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    const text = this.chatInput.value.trim();
                    if (text) {
                        this.chatInput.value = '';
                        this.addUserMessage(text);
                        this.processVoiceCommand(text);
                    }
                }
            });
        }

        // Category buttons
        this.categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                this.openAssistantPanel();
                
                // Wait for greeting if needed
                setTimeout(() => {
                    // Handle special categories (facilities)
                    if (category === 'tuvalet' || category === 'giris' || category === 'atm') {
                        const facilityMap = {
                            'tuvalet': 'Tuvalet arıyorum',
                            'giris': 'Giriş/Çıkış arıyorum',
                            'atm': 'ATM arıyorum'
                        };
                        const command = facilityMap[category];
                        this.addUserMessage(command);
                        this.handleFacilitySearch(category);
                    } else if (category === 'diger') {
                        // Show a prompt
                        const response = "Ne aramak istiyorsunuz? Mağaza adı söyleyebilir veya konuşmak için mikrofon butonuna basabilirsiniz.";
                        this.showResponse(response);
                        this.speak(response);
                    } else {
                        // Handle category search
                        const categoryNames = {
                            'giyim': 'Giyim mağazaları arıyorum',
                            'yeme_icme': 'Yemek yeri arıyorum'
                        };
                        this.addUserMessage(categoryNames[category] || category);
                        this.handleCategorySearch(category, category);
                    }
                }, 100);
            });
        });

        // Search input
        let searchTimeout;
        this.searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.performSearch(e.target.value);
            }, 300);
        });

        this.searchInput.addEventListener('focus', () => {
            if (this.searchInput.value.length >= 2) {
                this.performSearch(this.searchInput.value);
            }
        });

        // Click outside to close results
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-row') && !e.target.closest('.search-results')) {
                this.hideSearchResults();
            }
        });

        // Result item click
        this.searchResults.addEventListener('click', (e) => {
            const resultItem = e.target.closest('.result-item');
            if (resultItem) {
                const title = resultItem.dataset.title;
                const unit = UNITS_DATA.find(u => u.title === title);
                if (unit) {
                    this.selectResult(unit);
                }
            }
        });

        // Suggestion chips (inside assistant panel)
        this.suggestionChips.forEach(chip => {
            chip.addEventListener('click', () => {
                // Get command based on current language
                const commandKey = `command${this.currentLanguage.charAt(0).toUpperCase() + this.currentLanguage.slice(1)}`;
                const command = chip.dataset[commandKey] || chip.dataset.commandTr;
                this.addUserMessage(command);
                this.processVoiceCommand(command);
            });
        });

        // Enter key on search
        this.searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const query = this.searchInput.value.trim();
                if (query) {
                    this.hideSearchResults();
                    this.openAssistantPanel();
                    // Wait a bit for greeting, then add user message
                    setTimeout(() => {
                        this.addUserMessage(query);
                        this.processVoiceCommand(query);
                    }, 100);
                    this.searchInput.value = '';
                }
            }
        });

        // Load voices (needed for some browsers)
        if (this.synthesis) {
            this.synthesis.onvoiceschanged = () => {
                this.synthesis.getVoices();
            };
        }
    }

    // ========================================
    // Assistant Panel Controls
    // ========================================

    openAssistantPanel() {
        this.bottomSheet.classList.add('assistant-active');
        this.assistantPanel.classList.add('active');
        this.bottomSheet.classList.add('expanded');
        
        // Show language selection modal on first open
        if (this.isFirstOpen) {
            this.showLanguageModal();
        } else if (this.chatMessages.length === 0) {
            // Show greeting if chat is empty and not first open
            this.showGreeting();
        }
    }
    
    showLanguageModal() {
        if (this.languageModal) {
            this.languageModal.classList.add('active');
        }
    }
    
    hideLanguageModal() {
        if (this.languageModal) {
            this.languageModal.classList.remove('active');
        }
    }
    
    selectLanguageFromModal(lang) {
        this.setLanguage(lang);
        this.hideLanguageModal();
        this.isFirstOpen = false;
        
        // Show greeting after language selection
        if (this.chatMessages.length === 0) {
            this.showGreeting();
        }
    }

    closeAssistantPanel() {
        this.bottomSheet.classList.remove('assistant-active');
        this.assistantPanel.classList.remove('active', 'listening', 'processing', 'speaking');
        this.bottomSheet.classList.remove('expanded');
        if (this.listeningIndicator) this.listeningIndicator.classList.remove('active');
        if (this.chatInputBox) this.chatInputBox.classList.remove('listening');
        if (this.chatInput) this.chatInput.value = '';
        this.resetConversationState();
        this.clearChatHistory();
        
        // Stop any ongoing speech
        if (this.synthesis) {
            this.synthesis.cancel();
        }
        
        // Stop listening if active
        if (this.isListening && this.recognition) {
            this.recognition.stop();
        }
    }

    updateStatus(text) {
        if (this.statusText) {
            this.statusText.textContent = text;
        }
        // Could also update placeholder text or other UI elements here
        console.log('Status:', text);
    }
}

// ========================================
// Initialize App
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    window.assistant = new SpeechAssistant();
});


