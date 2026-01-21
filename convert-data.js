const fs = require('fs');

const data = JSON.parse(fs.readFileSync('units.json', 'utf-8'));

// Helper function to clean JSON patterns from title
function cleanTitle(title) {
    if (!title) return '';
    
    let cleaned = title;
    
    // Excel uses "smart quotes" (curly quotes) - char codes 8220 and 8221
    // First normalize all quote types to regular quotes
    cleaned = cleaned.replace(/[\u201C\u201D\u201E\u201F\u2033\u2036]/g, '"');
    
    // Now remove JSON-like patterns: {"id":"something"}
    cleaned = cleaned.replace(/\{"id":"[^"]*"\}/g, '');
    
    // Remove extra spaces
    cleaned = cleaned.replace(/\s+/g, ' ').trim();
    
    return cleaned;
}

// Clean and process data
const units = data
    .map(item => {
        const title = cleanTitle(item.Title);
        
        // Skip entries that are empty after cleaning
        if (!title || title.length < 2) return null;
        
        return {
            id: item.ID || '',
            title: title,
            floor: item.Floor,
            category: item.Cat_TR || item.Category || '',
            description: item.Description || '',
            phone: item.Telephone || '',
            logo: item.Logo || '',
            web: item.Web || ''
        };
    })
    .filter(item => item !== null);

// Remove duplicates based on title
const uniqueUnits = [];
const seenTitles = new Set();

for (const unit of units) {
    if (!seenTitles.has(unit.title.toLowerCase())) {
        seenTitles.add(unit.title.toLowerCase());
        uniqueUnits.push(unit);
    }
}

const jsContent = `// InMapper Zorlu Center - Unit Data
// Auto-generated from Excel file

const UNITS_DATA = ${JSON.stringify(uniqueUnits, null, 2)};

// Floor names mapping
const FLOOR_NAMES = {
    '-3': 'Bodrum 3 (B3)',
    '-2': 'Bodrum 2 (B2)',
    '-1': 'Bodrum 1 (B1)',
    '0': 'Zemin Kat',
    '1': '1. Kat',
    '2': '2. Kat',
    '3': '3. Kat',
    '4': '4. Kat',
    '5': '5. Kat'
};

// Category icons
const CATEGORY_ICONS = {
    'Yeme & İçme': '🍽️',
    'Giyim & Aksesuar': '👔',
    'Kozmetik & Sağlık': '💄',
    'Elektronik': '📱',
    'Kültür & Eğlence': '🎭',
    'Hizmet Mağazaları': '🔧',
    'Ev & Yaşam': '🏠',
    'Spor': '⚽',
    'Çocuk': '👶',
    'Takı & Aksesuar': '💍',
    'default': '📍'
};
`;

fs.writeFileSync('units-data.js', jsContent);
console.log(`Converted ${uniqueUnits.length} unique units to units-data.js`);

// Log first 10 for verification
console.log('\nFirst 10 units:');
uniqueUnits.slice(0, 10).forEach(u => console.log(`- ${u.title} (Floor: ${u.floor})`));
