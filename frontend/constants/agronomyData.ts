/**
 * Georgian Agricultural Knowledge Base
 * სასოფლო-სამეურნეო ცოდნის ბაზა
 * 
 * Sources:
 * - საქართველოს აგრარული უნივერსიტეტი
 * - FAO (Food and Agriculture Organization)
 * - CABI (Centre for Agriculture and Bioscience International)
 */

// ==========================================
// CROP DATA (მცენარეები)
// ==========================================

export interface CropData {
    nameKa: string;
    nameLatin: string;
    category: string;
    optimalTemp: { min: number; max: number };
    frostRisk: number; // Temperature below which frost damage occurs
    regions: string[];
    commonDiseases: string[];
    growingSeason: { start: string; end: string };
    waterNeeds: 'low' | 'medium' | 'high';
}

export const GEORGIAN_CROPS: Record<string, CropData> = {
    // ხეხილი (Fruit Trees)
    'ვაზი': {
        nameKa: 'ვაზი',
        nameLatin: 'Vitis vinifera',
        category: 'ხეხილი',
        optimalTemp: { min: 15, max: 30 },
        frostRisk: -2,
        regions: ['კახეთი', 'იმერეთი', 'რაჭა-ლეჩხუმი', 'ქართლი'],
        commonDiseases: ['ჭრაქი', 'ნაცარი', 'ანთრაქნოზი', 'ბაქტერიული კიბო'],
        growingSeason: { start: 'მარტი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },
    'ვაშლი': {
        nameKa: 'ვაშლი',
        nameLatin: 'Malus domestica',
        category: 'ხეხილი',
        optimalTemp: { min: 10, max: 25 },
        frostRisk: -5,
        regions: ['შიდა ქართლი', 'კახეთი', 'სამცხე-ჯავახეთი'],
        commonDiseases: ['ვაშლის ქეცი', 'ფიტოფტოროზი', 'ნაცარი', 'მონილიოზი'],
        growingSeason: { start: 'მარტი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },
    'ატამი': {
        nameKa: 'ატამი',
        nameLatin: 'Prunus persica',
        category: 'ხეხილი',
        optimalTemp: { min: 15, max: 30 },
        frostRisk: -3,
        regions: ['კახეთი', 'შიდა ქართლი', 'ქვემო ქართლი'],
        commonDiseases: ['კურკოვანი ხილის ხრიანება', 'მონილიოზი', 'კლასტეროსპორიოზი'],
        growingSeason: { start: 'თებერვალი', end: 'სექტემბერი' },
        waterNeeds: 'high'
    },
    'მსხალი': {
        nameKa: 'მსხალი',
        nameLatin: 'Pyrus communis',
        category: 'ხეხილი',
        optimalTemp: { min: 10, max: 25 },
        frostRisk: -4,
        regions: ['კახეთი', 'შიდა ქართლი', 'იმერეთი'],
        commonDiseases: ['ვაშლის ქეცი', 'ფიტოფტოროზი', 'მონილიოზი'],
        growingSeason: { start: 'მარტი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },
    'ქლიავი': {
        nameKa: 'ქლიავი',
        nameLatin: 'Prunus domestica',
        category: 'ხეხილი',
        optimalTemp: { min: 12, max: 28 },
        frostRisk: -4,
        regions: ['კახეთი', 'იმერეთი', 'რაჭა'],
        commonDiseases: ['მონილიოზი', 'კლასტეროსპორიოზი', 'ქლიავის ხრიანება'],
        growingSeason: { start: 'მარტი', end: 'სექტემბერი' },
        waterNeeds: 'medium'
    },
    'ალუბალი': {
        nameKa: 'ალუბალი',
        nameLatin: 'Prunus avium',
        category: 'ხეხილი',
        optimalTemp: { min: 12, max: 26 },
        frostRisk: -3,
        regions: ['კახეთი', 'შიდა ქართლი', 'იმერეთი'],
        commonDiseases: ['მონილიოზი', 'კოკომიკოზი', 'ბაქტერიული კიბო'],
        growingSeason: { start: 'მარტი', end: 'ივნისი' },
        waterNeeds: 'medium'
    },
    'ლეღვი': {
        nameKa: 'ლეღვი',
        nameLatin: 'Ficus carica',
        category: 'ხეხილი',
        optimalTemp: { min: 18, max: 35 },
        frostRisk: -8,
        regions: ['კახეთი', 'ქვემო ქართლი', 'აჭარა'],
        commonDiseases: ['ანთრაქნოზი', 'ფიტოფტოროზი'],
        growingSeason: { start: 'აპრილი', end: 'ოქტომბერი' },
        waterNeeds: 'low'
    },
    'ბროწეული': {
        nameKa: 'ბროწეული',
        nameLatin: 'Punica granatum',
        category: 'ხეხილი',
        optimalTemp: { min: 20, max: 35 },
        frostRisk: -10,
        regions: ['კახეთი', 'ქვემო ქართლი'],
        commonDiseases: ['ანთრაქნოზი', 'ნაცარი'],
        growingSeason: { start: 'აპრილი', end: 'ნოემბერი' },
        waterNeeds: 'low'
    },
    'კივი': {
        nameKa: 'კივი',
        nameLatin: 'Actinidia deliciosa',
        category: 'ხეხილი',
        optimalTemp: { min: 15, max: 28 },
        frostRisk: -5,
        regions: ['აჭარა', 'სამეგრელო', 'გურია'],
        commonDiseases: ['ნაცარი', 'ბოტრიტისი'],
        growingSeason: { start: 'მარტი', end: 'ნოემბერი' },
        waterNeeds: 'high'
    },
    'ხურმა': {
        nameKa: 'ხურმა',
        nameLatin: 'Diospyros kaki',
        category: 'ხეხილი',
        optimalTemp: { min: 18, max: 32 },
        frostRisk: -10,
        regions: ['აჭარა', 'სამეგრელო', 'გურია', 'კახეთი'],
        commonDiseases: ['ანთრაქნოზი'],
        growingSeason: { start: 'აპრილი', end: 'ნოემბერი' },
        waterNeeds: 'medium'
    },
    'თხილი': {
        nameKa: 'თხილი',
        nameLatin: 'Corylus avellana',
        category: 'თხილეული',
        optimalTemp: { min: 10, max: 28 },
        frostRisk: -10,
        regions: ['სამეგრელო', 'გურია', 'იმერეთი', 'აჭარა'],
        commonDiseases: ['ნაცარი', 'ბაქტერიული დამწვრობა'],
        growingSeason: { start: 'მარტი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },
    'კაკალი': {
        nameKa: 'კაკალი',
        nameLatin: 'Juglans regia',
        category: 'თხილეული',
        optimalTemp: { min: 12, max: 30 },
        frostRisk: -6,
        regions: ['კახეთი', 'იმერეთი', 'შიდა ქართლი'],
        commonDiseases: ['ანთრაქნოზი', 'ბაქტერიოზი'],
        growingSeason: { start: 'აპრილი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },

    // ბოსტნეული (Vegetables)
    'პომიდორი': {
        nameKa: 'პომიდორი',
        nameLatin: 'Solanum lycopersicum',
        category: 'ბოსტნეული',
        optimalTemp: { min: 18, max: 28 },
        frostRisk: 0,
        regions: ['კახეთი', 'ქვემო ქართლი', 'შიდა ქართლი'],
        commonDiseases: ['ფიტოფტოროზი', 'ალტერნარიოზი', 'ვერტიცილიოზი', 'მოზაიკა'],
        growingSeason: { start: 'აპრილი', end: 'ოქტომბერი' },
        waterNeeds: 'high'
    },
    'კიტრი': {
        nameKa: 'კიტრი',
        nameLatin: 'Cucumis sativus',
        category: 'ბოსტნეული',
        optimalTemp: { min: 20, max: 30 },
        frostRisk: 0,
        regions: ['კახეთი', 'ქვემო ქართლი', 'შიდა ქართლი'],
        commonDiseases: ['ნაცარი', 'პერონოსპოროზი', 'ანთრაქნოზი'],
        growingSeason: { start: 'მაისი', end: 'სექტემბერი' },
        waterNeeds: 'high'
    },
    'წიწაკა': {
        nameKa: 'წიწაკა',
        nameLatin: 'Capsicum annuum',
        category: 'ბოსტნეული',
        optimalTemp: { min: 20, max: 30 },
        frostRisk: 0,
        regions: ['კახეთი', 'ქვემო ქართლი', 'შიდა ქართლი'],
        commonDiseases: ['ფიტოფტოროზი', 'ვერტიცილიოზი', 'მოზაიკა'],
        growingSeason: { start: 'მაისი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },
    'ბადრიჯანი': {
        nameKa: 'ბადრიჯანი',
        nameLatin: 'Solanum melongena',
        category: 'ბოსტნეული',
        optimalTemp: { min: 22, max: 32 },
        frostRisk: 0,
        regions: ['კახეთი', 'ქვემო ქართლი'],
        commonDiseases: ['ფიტოფტოროზი', 'ვერტიცილიოზი'],
        growingSeason: { start: 'მაისი', end: 'ოქტომბერი' },
        waterNeeds: 'high'
    },
    'კომბოსტო': {
        nameKa: 'კომბოსტო',
        nameLatin: 'Brassica oleracea',
        category: 'ბოსტნეული',
        optimalTemp: { min: 12, max: 22 },
        frostRisk: -5,
        regions: ['შიდა ქართლი', 'კახეთი', 'იმერეთი'],
        commonDiseases: ['კლუბნიანი ფესვები', 'პერონოსპოროზი', 'შავი ფეხი'],
        growingSeason: { start: 'მარტი', end: 'ნოემბერი' },
        waterNeeds: 'high'
    },
    'ხახვი': {
        nameKa: 'ხახვი',
        nameLatin: 'Allium cepa',
        category: 'ბოსტნეული',
        optimalTemp: { min: 15, max: 25 },
        frostRisk: -3,
        regions: ['კახეთი', 'ქვემო ქართლი', 'შიდა ქართლი'],
        commonDiseases: ['პერონოსპოროზი', 'ბოტრიტისი', 'ჭანთა'],
        growingSeason: { start: 'მარტი', end: 'სექტემბერი' },
        waterNeeds: 'medium'
    },
    'ნიორი': {
        nameKa: 'ნიორი',
        nameLatin: 'Allium sativum',
        category: 'ბოსტნეული',
        optimalTemp: { min: 12, max: 24 },
        frostRisk: -6,
        regions: ['კახეთი', 'იმერეთი', 'რაჭა'],
        commonDiseases: ['ჟანგი', 'ბოტრიტისი', 'ფუზარიოზი'],
        growingSeason: { start: 'ოქტომბერი', end: 'ივნისი' },
        waterNeeds: 'low'
    },
    'კარტოფილი': {
        nameKa: 'კარტოფილი',
        nameLatin: 'Solanum tuberosum',
        category: 'ბოსტნეული',
        optimalTemp: { min: 15, max: 22 },
        frostRisk: -2,
        regions: ['სამცხე-ჯავახეთი', 'შიდა ქართლი', 'კახეთი'],
        commonDiseases: ['ფიტოფტოროზი', 'ალტერნარიოზი', 'რიზოქტონიოზი', 'ქეცი'],
        growingSeason: { start: 'მარტი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },
    'სტაფილო': {
        nameKa: 'სტაფილო',
        nameLatin: 'Daucus carota',
        category: 'ბოსტნეული',
        optimalTemp: { min: 15, max: 24 },
        frostRisk: -3,
        regions: ['კახეთი', 'შიდა ქართლი', 'იმერეთი'],
        commonDiseases: ['ალტერნარიოზი', 'ბაქტერიოზი', 'ჭანთა'],
        growingSeason: { start: 'მარტი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },
    'ჭარხალი': {
        nameKa: 'ჭარხალი',
        nameLatin: 'Beta vulgaris',
        category: 'ბოსტნეული',
        optimalTemp: { min: 12, max: 24 },
        frostRisk: -4,
        regions: ['კახეთი', 'შიდა ქართლი'],
        commonDiseases: ['ცერკოსპოროზი', 'პერონოსპოროზი'],
        growingSeason: { start: 'აპრილი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },
    'ლობიო': {
        nameKa: 'ლობიო',
        nameLatin: 'Phaseolus vulgaris',
        category: 'ბოსტნეული',
        optimalTemp: { min: 18, max: 28 },
        frostRisk: 0,
        regions: ['კახეთი', 'იმერეთი', 'სამეგრელო'],
        commonDiseases: ['ანთრაქნოზი', 'ჟანგი', 'ბაქტერიოზი'],
        growingSeason: { start: 'აპრილი', end: 'სექტემბერი' },
        waterNeeds: 'medium'
    },
    'სოიო': {
        nameKa: 'სოიო',
        nameLatin: 'Glycine max',
        category: 'ბოსტნეული',
        optimalTemp: { min: 20, max: 30 },
        frostRisk: 0,
        regions: ['კახეთი', 'ქვემო ქართლი'],
        commonDiseases: ['ჟანგი', 'ფიტოფტოროზი'],
        growingSeason: { start: 'მაისი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },

    // მარცვლეული (Cereals)
    'ხორბალი': {
        nameKa: 'ხორბალი',
        nameLatin: 'Triticum aestivum',
        category: 'მარცვლეული',
        optimalTemp: { min: 12, max: 25 },
        frostRisk: -15,
        regions: ['კახეთი', 'ქვემო ქართლი', 'შიდა ქართლი'],
        commonDiseases: ['ჟანგი', 'სეპტორიოზი', 'ფუზარიოზი', 'ნაცარი'],
        growingSeason: { start: 'ოქტომბერი', end: 'ივლისი' },
        waterNeeds: 'low'
    },
    'ქერი': {
        nameKa: 'ქერი',
        nameLatin: 'Hordeum vulgare',
        category: 'მარცვლეული',
        optimalTemp: { min: 10, max: 24 },
        frostRisk: -12,
        regions: ['კახეთი', 'ქვემო ქართლი', 'საქართველოს მთიანეთი'],
        commonDiseases: ['ჟანგი', 'ნაცარი', 'სეპტორიოზი'],
        growingSeason: { start: 'ოქტომბერი', end: 'ივნისი' },
        waterNeeds: 'low'
    },
    'სიმინდი': {
        nameKa: 'სიმინდი',
        nameLatin: 'Zea mays',
        category: 'მარცვლეული',
        optimalTemp: { min: 18, max: 32 },
        frostRisk: 0,
        regions: ['კახეთი', 'სამეგრელო', 'იმერეთი', 'გურია'],
        commonDiseases: ['ფუზარიოზი', 'ჰელმინთოსპორიოზი', 'ჩიტისი'],
        growingSeason: { start: 'აპრილი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },

    // ციტრუსი (Citrus)
    'მანდარინი': {
        nameKa: 'მანდარინი',
        nameLatin: 'Citrus reticulata',
        category: 'ციტრუსი',
        optimalTemp: { min: 18, max: 32 },
        frostRisk: -3,
        regions: ['აჭარა', 'სამეგრელო', 'გურია'],
        commonDiseases: ['ციტრუსის ფესვის ხრიანება', 'ანთრაქნოზი', 'მელანოზი'],
        growingSeason: { start: 'მთელი წელი', end: '' },
        waterNeeds: 'medium'
    },
    'ფორთოხალი': {
        nameKa: 'ფორთოხალი',
        nameLatin: 'Citrus sinensis',
        category: 'ციტრუსი',
        optimalTemp: { min: 18, max: 32 },
        frostRisk: -2,
        regions: ['აჭარა', 'სამეგრელო'],
        commonDiseases: ['ციტრუსის ხრიანება', 'ანთრაქნოზი'],
        growingSeason: { start: 'მთელი წელი', end: '' },
        waterNeeds: 'medium'
    },
    'ლიმონი': {
        nameKa: 'ლიმონი',
        nameLatin: 'Citrus limon',
        category: 'ციტრუსი',
        optimalTemp: { min: 18, max: 30 },
        frostRisk: -1,
        regions: ['აჭარა'],
        commonDiseases: ['ანთრაქნოზი', 'მელანოზი'],
        growingSeason: { start: 'მთელი წელი', end: '' },
        waterNeeds: 'medium'
    },

    // კენკროვანი (Berries)
    'მარწყვი': {
        nameKa: 'მარწყვი',
        nameLatin: 'Fragaria × ananassa',
        category: 'კენკროვანი',
        optimalTemp: { min: 15, max: 25 },
        frostRisk: -3,
        regions: ['კახეთი', 'იმერეთი', 'აჭარა'],
        commonDiseases: ['ბოტრიტისი', 'ვერტიცილიოზი', 'ნაცარი'],
        growingSeason: { start: 'მარტი', end: 'ივნისი' },
        waterNeeds: 'high'
    },
    'ჟოლო': {
        nameKa: 'ჟოლო',
        nameLatin: 'Rubus idaeus',
        category: 'კენკროვანი',
        optimalTemp: { min: 12, max: 24 },
        frostRisk: -6,
        regions: ['რაჭა', 'სვანეთი', 'სამცხე-ჯავახეთი'],
        commonDiseases: ['ანთრაქნოზი', 'ჟანგი', 'ბოტრიტისი'],
        growingSeason: { start: 'მაისი', end: 'ოქტომბერი' },
        waterNeeds: 'medium'
    },
    'მოცვი': {
        nameKa: 'მოცვი',
        nameLatin: 'Vaccinium spp.',
        category: 'კენკროვანი',
        optimalTemp: { min: 15, max: 25 },
        frostRisk: -8,
        regions: ['რაჭა', 'საქართველოს მთიანეთი'],
        commonDiseases: ['მონილიოზი', 'ანთრაქნოზი'],
        growingSeason: { start: 'მაისი', end: 'ოქტომბერი' },
        waterNeeds: 'high'
    },

    // ტექნიკური კულტურები
    'ჩაი': {
        nameKa: 'ჩაი',
        nameLatin: 'Camellia sinensis',
        category: 'ტექნიკური',
        optimalTemp: { min: 18, max: 28 },
        frostRisk: -5,
        regions: ['აჭარა', 'სამეგრელო', 'გურია', 'იმერეთი'],
        commonDiseases: ['ბლისტერი', 'ფიტოფტოროზი'],
        growingSeason: { start: 'მთელი წელი', end: '' },
        waterNeeds: 'high'
    },
    'მზესუმზირა': {
        nameKa: 'მზესუმზირა',
        nameLatin: 'Helianthus annuus',
        category: 'ტექნიკური',
        optimalTemp: { min: 18, max: 30 },
        frostRisk: 0,
        regions: ['კახეთი', 'ქვემო ქართლი'],
        commonDiseases: ['ჟანგი', 'ნაცარი', 'ფომოპსისი'],
        growingSeason: { start: 'აპრილი', end: 'სექტემბერი' },
        waterNeeds: 'low'
    }
};

// ==========================================
// DISEASE DATA (დაავადებები)
// ==========================================

export interface DiseaseData {
    nameKa: string;
    nameLatin: string;
    type: 'სოკოვანი' | 'ბაქტერიული' | 'ვირუსული' | 'ფიზიოლოგიური' | 'მავნებელი';
    symptoms: string[];
    causes: string[];
    treatment: {
        organic: string[];
        chemical: string[];
    };
    prevention: string[];
    severity: 'დაბალი' | 'საშუალო' | 'მაღალი' | 'კრიტიკული';
    source: string;
}

export const GEORGIAN_DISEASES: Record<string, DiseaseData> = {
    // სოკოვანი დაავადებები
    'ჭრაქი': {
        nameKa: 'ჭრაქი (ყალბი ნაცარი)',
        nameLatin: 'Plasmopara viticola',
        type: 'სოკოვანი',
        symptoms: [
            'ფოთლებზე ზეთოვანი ყვითელი ლაქები',
            'ფოთლის ქვედა მხარეს თეთრი ბეწვისებრი საფარი',
            'მტევნის დამწიფებამდე გაშავება და გახმობა',
            'ფოთლების ნაადრევი ცვენა'
        ],
        causes: [
            'მაღალი ტენიანობა (>80%)',
            'ხანგრძლივი ნალექები',
            'ტემპერატურა 20-25°C',
            'ცუდი აერაცია ვენახში'
        ],
        treatment: {
            organic: [
                'ბორდოს ნარევი 1%',
                'სპილენძის ჰიდროქსიდი',
                'ბიორაციონალური პრეპარატები'
            ],
            chemical: [
                'მანკოცები (Dithane)',
                'მეტალაქსილი (Ridomil Gold)',
                'ფოსეტილ ალუმინი (Aliette)'
            ]
        },
        prevention: [
            'ვაზის სწორი ფორმირება და აერაცია',
            'ინფიცირებული ნაწილების მოცილება',
            'პროფილაქტიკური შესხურება გაზაფხულზე',
            'რეზისტენტული ჯიშების გამოყენება'
        ],
        severity: 'კრიტიკული',
        source: 'FAO/CABI Crop Protection Compendium'
    },
    'ნაცარი': {
        nameKa: 'ნაცარი (ჭეშმარიტი ნაცარი)',
        nameLatin: 'Uncinula necator / Erysiphe necator',
        type: 'სოკოვანი',
        symptoms: [
            'ფოთლებზე თეთრი ფხვნილისებრი საფარი',
            'მტევნებზე თეთრი ნადები',
            'მარცვლების გასკდომა',
            'ფოთლების დეფორმაცია'
        ],
        causes: [
            'მშრალი, თბილი ამინდი',
            'ტემპერატურა 20-27°C',
            'დაჩრდილული ადგილები',
            'აზოტიანი სასუქების ჭარბი გამოყენება'
        ],
        treatment: {
            organic: [
                'გოგირდის პრეპარატები',
                'კალიუმის ბიკარბონატი',
                'ნიმის ზეთი'
            ],
            chemical: [
                'ტრიადიმეფონი (Bayleton)',
                'მიკლობუტანილი (Rally)',
                'აზოქსისტრობინი (Quadris)'
            ]
        },
        prevention: [
            'კარგი ვენტილაცია',
            'ზომიერი აზოტიანი განოყიერება',
            'ინფიცირებული ნაწილების მოწყვეტა',
            'პროფილაქტიკური შესხურება'
        ],
        severity: 'მაღალი',
        source: 'საქართველოს აგრარული უნივერსიტეტი'
    },
    'ფიტოფტოროზი': {
        nameKa: 'ფიტოფტოროზი',
        nameLatin: 'Phytophthora infestans',
        type: 'სოკოვანი',
        symptoms: [
            'ფოთლებზე მუქი ყავისფერი ლაქები',
            'ღეროს გაშავება',
            'ნაყოფებზე მუქი ხისტი ლაქები',
            'მთელი მცენარის სწრაფი ხმობა'
        ],
        causes: [
            'მაღალი ტენიანობა',
            'გრილი ამინდი (15-20°C)',
            'ხშირი ნალექები',
            'დაავადებული თესლი ან ბოლქვი'
        ],
        treatment: {
            organic: [
                'სპილენძის პრეპარატები',
                'ბორდოს ნარევი',
                'ტრიქოდერმა'
            ],
            chemical: [
                'მეტალაქსილი + მანკოცები',
                'ციმოქსანილი',
                'მანკოცები'
            ]
        },
        prevention: [
            'თესლბრუნვა (3-4 წელი)',
            'ჯანსაღი თესლის გამოყენება',
            'სწორი მორწყვა (არა ზევიდან)',
            'მცენარეთა შორის დისტანცია'
        ],
        severity: 'კრიტიკული',
        source: 'FAO Plant Health Guidelines'
    },
    'მონილიოზი': {
        nameKa: 'მონილიოზი (ნაყოფის ხრიანება)',
        nameLatin: 'Monilinia fructigena',
        type: 'სოკოვანი',
        symptoms: [
            'ნაყოფებზე ყავისფერი ხრიანების ლაქები',
            'კონცენტრული ყვითელ-ნაცრისფერი რგოლები',
            'ნაყოფის მუმიფიკაცია',
            'ყვავილების ხმობა'
        ],
        causes: [
            'ტენიანი ამინდი ყვავილობისას',
            'დაზიანებული ნაყოფები',
            'მავნებლების მიერ დაზიანება'
        ],
        treatment: {
            organic: [
                'სპილენძის პრეპარატები',
                'ბიოფუნგიციდები'
            ],
            chemical: [
                'იპროდიონი',
                'თიოფანატ-მეთილი',
                'ტებუკონაზოლი'
            ]
        },
        prevention: [
            'მუმიფიცირებული ნაყოფების მოცილება',
            'ყვავილობამდე შესხურება',
            'მავნებლებთან ბრძოლა'
        ],
        severity: 'მაღალი',
        source: 'CABI Invasive Species Compendium'
    },
    'ანთრაქნოზი': {
        nameKa: 'ანთრაქნოზი',
        nameLatin: 'Colletotrichum spp.',
        type: 'სოკოვანი',
        symptoms: [
            'ფოთლებზე წრიული ყავისფერი ლაქები',
            'ლაქების ცენტრში შავი წერტილები',
            'ღეროს დაზიანება',
            'ნაყოფების დახრიანება'
        ],
        causes: [
            'თბილი, ტენიანი პირობები',
            'წვიმის შხეფებით გავრცელება',
            'დაავადებული მცენარეული ნარჩენები'
        ],
        treatment: {
            organic: [
                'სპილენძის პრეპარატები',
                'ბაცილუს სუბტილისი'
            ],
            chemical: [
                'აზოქსისტრობინი',
                'დიფენოკონაზოლი',
                'კლორთალონილი'
            ]
        },
        prevention: [
            'ინფიცირებული ფოთლების მოცილება',
            'კარგი დრენაჟი',
            'თესლბრუნვა'
        ],
        severity: 'საშუალო',
        source: 'PlantVillage Database'
    },
    'ჟანგი': {
        nameKa: 'ჟანგი',
        nameLatin: 'Puccinia spp.',
        type: 'სოკოვანი',
        symptoms: [
            'ფოთლებზე ნარინჯისფერი ან ყავისფერი ფხვნილისებრი ლაქები',
            'ფოთლების ყვითლება და ცვენა',
            'მცენარის შესუსტება'
        ],
        causes: [
            'ტენიანი პირობები',
            'ზომიერი ტემპერატურა',
            'ქარით გავრცელება'
        ],
        treatment: {
            organic: [
                'გოგირდის პრეპარატები',
                'ნიმის ზეთი'
            ],
            chemical: [
                'ტრიადიმეფონი',
                'პროპიკონაზოლი',
                'მანკოცები'
            ]
        },
        prevention: [
            'რეზისტენტული ჯიშების გამოყენება',
            'ინფიცირებული ნარჩენების მოცილება',
            'ადრეული შესხურება'
        ],
        severity: 'საშუალო',
        source: 'FAO Crop Disease Database'
    },
    'ბოტრიტისი': {
        nameKa: 'ბოტრიტისი (რუხი სიდამპლე)',
        nameLatin: 'Botrytis cinerea',
        type: 'სოკოვანი',
        symptoms: [
            'რუხი ბეწვისებრი საფარი',
            'ნაყოფების დალპობა',
            'ყვავილების ხმობა',
            'ღეროს დამპლევა'
        ],
        causes: [
            'მაღალი ტენიანობა (>90%)',
            'გრილი პირობები',
            'ცუდი ვენტილაცია'
        ],
        treatment: {
            organic: [
                'ტრიქოდერმა',
                'ბაცილუს ამილოლიკვეფაციენსი'
            ],
            chemical: [
                'იპროდიონი',
                'ფენჰექსამიდი',
                'ბოსკალიდი'
            ]
        },
        prevention: [
            'კარგი ვენტილაცია',
            'ტენიანობის კონტროლი',
            'დაზიანებული ნაყოფების მოცილება'
        ],
        severity: 'მაღალი',
        source: 'CABI Crop Protection Compendium'
    },

    // ბაქტერიული დაავადებები
    'ბაქტერიული კიბო': {
        nameKa: 'ბაქტერიული კიბო',
        nameLatin: 'Agrobacterium tumefaciens',
        type: 'ბაქტერიული',
        symptoms: [
            'ფესვებზე და ღეროზე სიმსივნური წარმონაქმნები',
            'მცენარის შეფერხებული ზრდა',
            'ფოთლების ყვითლება'
        ],
        causes: [
            'ნიადაგში ბაქტერიის არსებობა',
            'დაზიანებული ფესვები ან ღერო',
            'ინფიცირებული სარგავი მასალა'
        ],
        treatment: {
            organic: [
                'სარგავი მასალის შემოწმება',
                'ბიოფუნგიციდები'
            ],
            chemical: [
                'სპილენძის პრეპარატები'
            ]
        },
        prevention: [
            'ჯანსაღი სარგავი მასალა',
            'ნიადაგის დეზინფექცია',
            'თესლბრუნვა'
        ],
        severity: 'მაღალი',
        source: 'საქართველოს მცენარეთა დაცვის ცენტრი'
    },

    // ვირუსული დაავადებები
    'მოზაიკა': {
        nameKa: 'მოზაიკა (ტომატის მოზაიკის ვირუსი)',
        nameLatin: 'Tomato mosaic virus (ToMV)',
        type: 'ვირუსული',
        symptoms: [
            'ფოთლებზე მოზაიკური ნახატი',
            'ფოთლების დეფორმაცია',
            'მცენარის შეფერხებული ზრდა',
            'ნაყოფების დეფორმაცია'
        ],
        causes: [
            'მექანიკური გადატანა',
            'ინფიცირებული თესლი',
            'მავნებლები (ბუგრები)'
        ],
        treatment: {
            organic: [
                'მკურნალობა არ არსებობს',
                'ინფიცირებული მცენარის მოცილება'
            ],
            chemical: []
        },
        prevention: [
            'ჯანსაღი თესლი',
            'ხელსაწყოების დეზინფექცია',
            'მავნებლებთან ბრძოლა',
            'რეზისტენტული ჯიშები'
        ],
        severity: 'მაღალი',
        source: 'EPPO Global Database'
    },

    // ფიზიოლოგიური პრობლემები
    'აზოტის დეფიციტი': {
        nameKa: 'აზოტის დეფიციტი',
        nameLatin: 'Nitrogen deficiency',
        type: 'ფიზიოლოგიური',
        symptoms: [
            'ქვედა ფოთლების ყვითლება',
            'მცენარის შეფერხებული ზრდა',
            'ღია მწვანე ფერი',
            'ადრეული სიმწიფე'
        ],
        causes: [
            'ნიადაგში აზოტის ნაკლებობა',
            'ჭარბი მორწყვა',
            'ცუდი დრენაჟი'
        ],
        treatment: {
            organic: [
                'კომპოსტი',
                'სისხლის ფქვილი',
                'მწვანე სასუქები'
            ],
            chemical: [
                'ამონიუმის ნიტრატი',
                'შარდოვანა',
                'კალიუმის ნიტრატი'
            ]
        },
        prevention: [
            'რეგულარული ნიადაგის ანალიზი',
            'დაბალანსებული განოყიერება',
            'ორგანული მატერიის დამატება'
        ],
        severity: 'საშუალო',
        source: 'FAO Soil Management Guidelines'
    },
    'კალიუმის დეფიციტი': {
        nameKa: 'კალიუმის დეფიციტი',
        nameLatin: 'Potassium deficiency',
        type: 'ფიზიოლოგიური',
        symptoms: [
            'ფოთლის კიდეების გაყვითლება და გახმობა',
            'ფოთლების დახვევა',
            'სუსტი ღერო',
            'ნაყოფების ხარისხის დაქვეითება'
        ],
        causes: [
            'ნიადაგში კალიუმის ნაკლებობა',
            'ქვიშიანი ნიადაგი',
            'ჭარბი აზოტი'
        ],
        treatment: {
            organic: [
                'კომპოსტი',
                'შეშის ნაცარი',
                'კელპი'
            ],
            chemical: [
                'კალიუმის სულფატი',
                'კალიუმის ქლორიდი'
            ]
        },
        prevention: [
            'ნიადაგის ანალიზი',
            'დაბალანსებული განოყიერება'
        ],
        severity: 'საშუალო',
        source: 'FAO Soil Management Guidelines'
    },
    'მაგნიუმის დეფიციტი': {
        nameKa: 'მაგნიუმის დეფიციტი',
        nameLatin: 'Magnesium deficiency',
        type: 'ფიზიოლოგიური',
        symptoms: [
            'ფოთლებზე ძარღვთაშორისი ქლოროზი',
            'ქვედა ფოთლების ყვითლება',
            'მეწამული შეფერვა'
        ],
        causes: [
            'მჟავე ნიადაგი',
            'ჭარბი კალიუმი',
            'ქვიშიანი ნიადაგი'
        ],
        treatment: {
            organic: [
                'დოლომიტის ფქვილი',
                'ეპსომის მარილი'
            ],
            chemical: [
                'მაგნიუმის სულფატი'
            ]
        },
        prevention: [
            'ნიადაგის pH-ის კორექცია',
            'დოლომიტის გამოყენება'
        ],
        severity: 'დაბალი',
        source: 'FAO Plant Nutrition Guide'
    }
};

// ==========================================
// HELPER FUNCTIONS
// ==========================================

/**
 * Get crop data by Georgian name
 */
export const getCropData = (cropName: string): CropData | null => {
    return GEORGIAN_CROPS[cropName] || null;
};

/**
 * Get disease data by Georgian name
 */
export const getDiseaseData = (diseaseName: string): DiseaseData | null => {
    return GEORGIAN_DISEASES[diseaseName] || null;
};

/**
 * Get diseases for a specific crop
 */
export const getDiseasesForCrop = (cropName: string): DiseaseData[] => {
    const crop = GEORGIAN_CROPS[cropName];
    if (!crop) return [];

    return crop.commonDiseases
        .map(d => GEORGIAN_DISEASES[d])
        .filter((d): d is DiseaseData => d !== undefined);
};

/**
 * Search diseases by symptom
 */
export const searchDiseasesBySymptom = (symptom: string): DiseaseData[] => {
    const lowerSymptom = symptom.toLowerCase();
    return Object.values(GEORGIAN_DISEASES).filter(disease =>
        disease.symptoms.some(s => s.toLowerCase().includes(lowerSymptom))
    );
};

/**
 * Get region-specific crops
 */
export const getCropsForRegion = (region: string): CropData[] => {
    return Object.values(GEORGIAN_CROPS).filter(crop =>
        crop.regions.includes(region)
    );
};

/**
 * Format crop context for AI prompt
 */
export const formatCropContext = (cropName: string): string => {
    const crop = GEORGIAN_CROPS[cropName];
    if (!crop) return '';

    const diseases = getDiseasesForCrop(cropName);

    return `
## მცენარის ინფორმაცია:
- **სახელი:** ${crop.nameKa} (${crop.nameLatin})
- **კატეგორია:** ${crop.category}
- **ოპტიმალური ტემპერატურა:** ${crop.optimalTemp.min}°C - ${crop.optimalTemp.max}°C
- **ყინვის ზღვარი:** ${crop.frostRisk}°C
- **წყლის საჭიროება:** ${crop.waterNeeds}
- **რეგიონები:** ${crop.regions.join(', ')}

## გავრცელებული დაავადებები:
${diseases.map(d => `- **${d.nameKa}** (${d.nameLatin}) - ${d.type}, სიმძიმე: ${d.severity}`).join('\n')}
`;
};

/**
 * Format disease context for AI prompt
 */
export const formatDiseaseContext = (diseases: DiseaseData[]): string => {
    return diseases.map(d => `
### ${d.nameKa}
- **ლათინური:** ${d.nameLatin}
- **ტიპი:** ${d.type}
- **სიმპტომები:** ${d.symptoms.join('; ')}
- **მიზეზები:** ${d.causes.join('; ')}
- **მწყობინე:** ${d.source}
`).join('\n');
};
