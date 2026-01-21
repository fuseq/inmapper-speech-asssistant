// ========================================
// Facilities Data - Tesisler (Tuvalet, ATM, Giriş/Çıkış)
// ========================================

const FACILITIES_DATA = {
    'tuvalet': [
        { id: 'wc-b2-1', title: 'Tuvalet', floor: -2, type: 'tuvalet' },
        { id: 'wc-b1-1', title: 'Tuvalet', floor: -1, type: 'tuvalet' },
        { id: 'wc-0-1', title: 'Tuvalet', floor: 0, type: 'tuvalet' },
        { id: 'wc-1-1', title: 'Tuvalet', floor: 1, type: 'tuvalet' },
        { id: 'wc-2-1', title: 'Tuvalet', floor: 2, type: 'tuvalet' },
        { id: 'wc-3-1', title: 'Tuvalet', floor: 3, type: 'tuvalet' }
    ],
    'atm': [
        { id: 'atm-b1-1', title: 'ATM', floor: -1, type: 'atm', bank: 'Garanti BBVA' },
        { id: 'atm-0-1', title: 'ATM', floor: 0, type: 'atm', bank: 'İş Bankası' },
        { id: 'atm-0-2', title: 'ATM', floor: 0, type: 'atm', bank: 'Yapı Kredi' }
    ],
    'giris': [
        { id: 'entrance-main', title: 'Ana Giriş', floor: 0, type: 'giris' },
        { id: 'entrance-metro', title: 'Metro Girişi', floor: -1, type: 'giris' },
        { id: 'entrance-parking-b2', title: 'Otopark Girişi', floor: -2, type: 'giris' },
        { id: 'entrance-parking-b3', title: 'Otopark Girişi', floor: -3, type: 'giris' },
        { id: 'entrance-psm', title: 'PSM Girişi', floor: 0, type: 'giris' }
    ]
};
