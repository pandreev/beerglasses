// --- COLLECTION DATA ---
const beerGlasses = [
    ...argentinaQuilmes,
    ...australiaFosters,
    ...austriaGoesser,
    ...belgiumAbbaye_dAulne,
    ...belgiumChouffe,
    ...belgiumDuvel,
    ...belgiumGrimbergen,
    ...belgiumGuldenDraak,
    ...belgiumLeffe,
    ...belgiumOthers,
    ...belgiumStella,
    ...bulgariaAriana,
    ...bulgariaHills,
    ...bulgariaKamenitza,
    ...bulgariaShumensko,
    ...bulgariaZagorka,
    ...bulgariaOthers,
    ...costaRicaImperial,
    ...chinaTsingtao,
    ...czechiaBudweiserBudvar,
    ...czechiaPilsnerUrquell,
    ...czechiaOthers,
    ...czechiaStarobrno,
    ...czechiaStaropramen,
    ...denmarkCarlsberg,
    ...denmarkTuborg,
    ...denmarkMikkeller,
    ...greeceMythos,
    ...greeceFix,
    ...englandCobra,
    ...englandMadri,
    ...englandOthers,
    ...indiaKingfisher,
    ...italyNastroAzzurro,
    ...italyIchnusa,
    ...italyPeroni,
    ...franceKronenbourg,
    ...franceOthers,
    ...germanyAyinger,
    ...germanyErdinger,
    ...germanyHackerPschorr,
    ...germanyHb,
    ...germanyFranziskaner,
    ...germanyBenediktiner,
    ...germanyLoewenbraeu,
    ...germanyPaulaner,
    ...germanyOthers,
    ...germanyWarsteiner,
    ...japanKirin,
    ...japanSapporo,
    ...irelandGuinness,
    ...irelandKilkenny,
    ...irelandMurphys,
    ...irelandSmithwicks,
    ...lithuaniaSvyturys,
    ...maltaCisk,
    ...moroccoBrasseriesDuMaroc,
    ...netherlandsAmstel,
    ...netherlandsBavaria,
    ...netherlandsBuckler,
    ...netherlandsHeineken,
    ...netherlandsLaTrappe,
    ...norwayRingnes,
    ...norwayOthers,
    ...portugalSagres,
    ...portugalSuperBock,
    ...scotlandBrewdog,
    ...scotlandSkol,
    ...scotlandTennents,
    ...spainAlhambra,
    ...spainAmbar,
    ...spainAmstelCerveza,
    ...spainArriaca,
    ...spainCruzcampo,
    ...spainDamm,
    ...spainDorada,
    ...spainElAguila,
    ...spainEstrellaGalicia,
    ...spainMahou,
    ...spainSanMiguel,
    ...spainVictoria,
    ...spainOthers,
    ...swedenSpendrup,
    ...tahitiHinano,
    ...thailandSingha,
    ...venezuelaPolar,
    ...uruguayCabesasBier,
    ...usaBudweiser,
    ...usaGooseIsland,
    ...usaFlyingDog,
];

// Map country to flag emoji
const countryFlags = {
    'Argentina': '🇦🇷',
    'Australia': '🇦🇺',
    'Austria': '🇦🇹',
    'Belgium': '🇧🇪',
    'Bulgaria': '🇧🇬',
    'Costa Rica': '🇨🇷',
    'China': '🇨🇳',
    'Czechia': '🇨🇿',
    'Denmark': '🇩🇰',
    'Estonia': '🇪🇪',
    'England': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    'France': '🇫🇷',
    'Germany': '🇩🇪',
    'Greece': '🇬🇷',
    'Hungary': '🇭🇺',
    'India': '🇮🇳',
    'Ireland': '🇮🇪',
    'Italy': '🇮🇹',
    'Lithuania': '🇱🇹',
    'Japan': '🇯🇵',
    'Malta': '🇲🇹',
    'Morocco': '🇲🇦',
    'Netherlands': '🇳🇱',
    'Norway': '🇳🇴',
    'Poland': '🇵🇱',
    'Portugal': '🇵🇹',
    'Romania': '🇷🇴',
    'Russia': '🇷🇺',
    'Scotland': '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
    'Spain': '🇪🇸',
    'Sweden': '🇸🇪',
    'French Polynesia': '🇵🇫',
    'Thailand': '🇹🇭',
    'Ukraine': '🇺🇦',
    'Uruguay': '🇺🇾',
    'Venezuela': '🇻🇪',
    'United Kingdom': '🇬🇧',
    'United States of America': '🇺🇸',
};

const countryContinents = {
    "Austria": "Europe",
    "Bulgaria": "Europe",
    "Belgium": "Europe",
    "Czechia": "Europe",
    "Denmark": "Europe",
    "England": "Europe",
    "Italy": "Europe",
    "France": "Europe",
    "Germany": "Europe",
    "Greece": "Europe",
    "Ireland": "Europe",
    "Lithuania": "Europe",
    "Portugal": "Europe",
    "Malta": "Europe",
    "Netherlands": "Europe",
    "Norway": "Europe",
    "Scotland": "Europe",
    "Spain": "Europe",
    "Sweden": "Europe",
    "Costa Rica": "North America",
    "United States of America": "North America",
    "Argentina": "South America",
    "Uruguay": "South America",
    "Venezuela": "South America",
    "Morocco": "Africa",
    "India": "Asia",
    "Japan": "Asia",
    "China": "Asia",
    "Thailand": "Asia",
    "Australia": "Oceania",
    "French Polynesia": "Oceania",
};

const continentOrder = ["Europe", "North America", "Asia", "South America", "Africa", "Oceania"];

// Group glasses by country
const grouped = beerGlasses.reduce((acc, glass) => {
    acc[glass.country] = acc[glass.country] || [];
    acc[glass.country].push(glass);
    return acc;
}, {});

function getBreweryImage(breweryName) {
    return breweries[breweryName] || 'breweries/img/default.png';
}

function getGlassesByBrewery(country, brewery) {
    return grouped[country]
        .filter(glass => glass.brewery === brewery)
        .sort((a, b) => {
            const nameCompare = a.name.localeCompare(b.name);
            if (nameCompare !== 0) return nameCompare;
            return a.type.localeCompare(b.type);
        });
}

// --- SEARCH HELPERS ---
function getSearchableText(glass) {
    return [glass.name, glass.brewery, glass.country, glass.type, glass.description, glass.top ? 'top' : '']
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
}

function searchGlasses(glasses, query) {
    const q = query.trim().toLowerCase();
    if (!q) return glasses;
    return glasses.filter(glass => getSearchableText(glass).includes(q));
}

function getTotalBeerGlassesPrice(glasses) {
    return glasses.reduce((total, glass) => {
        const price = parseFloat(glass.price);
        return total + (isNaN(price) ? 0 : price);
    }, 0);
}
