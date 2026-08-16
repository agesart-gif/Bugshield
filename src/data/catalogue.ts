export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  material: string;
  image: string;
  description: string;
  shortDescription: string;
  applications: string[];
  customization: string[];
}

export const masterCategories: string[] = [
  "01. MINING, QUARRYING & STONE EXCAVATION",
  "02. NATURAL STONE & RAW MATERIAL",
  "03. STONE PROCESSING & FINISHING",
  "04. HOME INTERIOR MARBLE PRODUCTS",
  "05. MARBLE KITCHEN & DINING",
  "06. MARBLE BATHROOM & SANITARYWARE",
  "07. PLANTERS, POTS & BOTANICAL DÉCOR",
  "08. HOME DÉCOR & LIFESTYLE",
  "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
  "10. ARCHITECTURAL STONE",
  "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
  "12. MARBLE & STONE SCULPTURE",
  "13. FOUNTAINS & WATER FEATURES",
  "14. LANDSCAPE & OUTDOOR STONE",
  "15. HOSPITALITY PRODUCTS",
  "16. OFFICE & CORPORATE PRODUCTS",
  "17. LUXURY GIFTS & CORPORATE GIFTS",
  "18. INLAY, MOSAIC & DECORATIVE STONE ART",
  "19. MARBLE & NATURAL STONE FURNITURE",
  "20. MONUMENTS, MEMORIALS & PUBLIC ART",
  "21. CUSTOM PROJECTS & BESPOKE MANUFACTURING",
  "22. EXPORT & GLOBAL STONE SUPPLY",
  "23. STONE RESEARCH, DESIGN & DEVELOPMENT",
  "24. DIGITAL DESIGN & VISUALIZATION",
  "25. MANUFACTURING & PRODUCTION SERVICES"
];

export const products: Product[] = [
  {
    "id": "p-001",
    "slug": "marble-washbasins",
    "name": "Marble Washbasins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Washbasins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Washbasins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-002",
    "slug": "granite-washbasins",
    "name": "Granite Washbasins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Granite",
    "image": "/placeholder.png",
    "description": "Premium high-end Granite Washbasins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Granite Washbasins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-003",
    "slug": "travertine-washbasins",
    "name": "Travertine Washbasins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Travertine",
    "image": "/placeholder.png",
    "description": "Premium high-end Travertine Washbasins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Travertine Washbasins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-004",
    "slug": "onyx-washbasins",
    "name": "Onyx Washbasins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Onyx",
    "image": "/placeholder.png",
    "description": "Premium high-end Onyx Washbasins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Onyx Washbasins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-005",
    "slug": "pedestal-washbasins",
    "name": "Pedestal Washbasins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Pedestal Washbasins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Pedestal Washbasins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-006",
    "slug": "tabletop-washbasins",
    "name": "Tabletop Washbasins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Tabletop Washbasins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Tabletop Washbasins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-007",
    "slug": "vessel-basins",
    "name": "Vessel Basins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Vessel Basins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Vessel Basins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-008",
    "slug": "countertop-basins",
    "name": "Countertop Basins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Countertop Basins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Countertop Basins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-009",
    "slug": "wall-mounted-basins",
    "name": "Wall-Mounted Basins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Wall-Mounted Basins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Wall-Mounted Basins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-010",
    "slug": "double-basins",
    "name": "Double Basins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Double Basins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Double Basins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-011",
    "slug": "custom-washbasins",
    "name": "Custom Washbasins",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Washbasins",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Custom Washbasins from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Custom Washbasins",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-012",
    "slug": "bathtubs",
    "name": "Bathtubs",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Bathroom",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Bathtubs from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Bathtubs",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-013",
    "slug": "vanity-tops",
    "name": "Vanity Tops",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Bathroom",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Vanity Tops from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Vanity Tops",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-014",
    "slug": "shower-trays",
    "name": "Shower Trays",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Bathroom",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Shower Trays from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Shower Trays",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-015",
    "slug": "shelves",
    "name": "Shelves",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Bathroom",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Shelves from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Shelves",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-016",
    "slug": "soap-dishes",
    "name": "Soap Dishes",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Bathroom",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Soap Dishes from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Soap Dishes",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-017",
    "slug": "toothbrush-holders",
    "name": "Toothbrush Holders",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Bathroom",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Toothbrush Holders from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Toothbrush Holders",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-018",
    "slug": "tumbler-holders",
    "name": "Tumbler Holders",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Bathroom",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Tumbler Holders from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Tumbler Holders",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-019",
    "slug": "tissue-holders",
    "name": "Tissue Holders",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Bathroom",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Tissue Holders from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Tissue Holders",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-020",
    "slug": "bathroom-trays",
    "name": "Bathroom Trays",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Bathroom",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Bathroom Trays from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Bathroom Trays",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-021",
    "slug": "complete-bathroom-sets",
    "name": "Complete Bathroom Sets",
    "category": "06. MARBLE BATHROOM & SANITARYWARE",
    "subcategory": "Bathroom",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Complete Bathroom Sets from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Complete Bathroom Sets",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-022",
    "slug": "marble-vases",
    "name": "Marble Vases",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Vases from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Vases",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-023",
    "slug": "stone-vases",
    "name": "Stone Vases",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Natural Stone",
    "image": "/placeholder.png",
    "description": "Premium high-end Stone Vases from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Stone Vases",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-024",
    "slug": "decorative-bowls",
    "name": "Decorative Bowls",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Decorative Bowls from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Decorative Bowls",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-025",
    "slug": "decorative-trays",
    "name": "Decorative Trays",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Decorative Trays from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Decorative Trays",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-026",
    "slug": "candle-holders",
    "name": "Candle Holders",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Candle Holders from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Candle Holders",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-027",
    "slug": "tealight-holders",
    "name": "Tealight Holders",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Tealight Holders from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Tealight Holders",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-028",
    "slug": "incense-holders",
    "name": "Incense Holders",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Incense Holders from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Incense Holders",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-029",
    "slug": "agarbatti-stands",
    "name": "Agarbatti Stands",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Agarbatti Stands from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Agarbatti Stands",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-030",
    "slug": "photo-frames",
    "name": "Photo Frames",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Photo Frames from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Photo Frames",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-031",
    "slug": "clocks",
    "name": "Clocks",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Clocks from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Clocks",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-032",
    "slug": "bookends",
    "name": "Bookends",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Bookends from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Bookends",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-033",
    "slug": "paperweights",
    "name": "Paperweights",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Paperweights from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Paperweights",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-034",
    "slug": "pen-stands",
    "name": "Pen Stands",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Pen Stands from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Pen Stands",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-035",
    "slug": "tissue-boxes",
    "name": "Tissue Boxes",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Tissue Boxes from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Tissue Boxes",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-036",
    "slug": "decorative-objects",
    "name": "Decorative Objects",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Decorative Objects from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Decorative Objects",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-037",
    "slug": "sculptural-objects",
    "name": "Sculptural Objects",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Sculptural Objects from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Sculptural Objects",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-038",
    "slug": "table-d\u00e9cor",
    "name": "Table D\u00e9cor",
    "category": "08. HOME DÉCOR & LIFESTYLE",
    "subcategory": "Home D\u00e9cor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Table D\u00e9cor from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Table D\u00e9cor",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-039",
    "slug": "marble-chakla",
    "name": "Marble Chakla",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Chakla from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Chakla",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-040",
    "slug": "marble-belan",
    "name": "Marble Belan",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Belan from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Belan",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-041",
    "slug": "marble-imam-dasta",
    "name": "Marble Imam Dasta",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Imam Dasta from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Imam Dasta",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-042",
    "slug": "mortar-and-pestle",
    "name": "Mortar & Pestle",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Mortar & Pestle from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Mortar & Pestle",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-043",
    "slug": "masala-mortars",
    "name": "Masala Mortars",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Masala Mortars from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Masala Mortars",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-044",
    "slug": "spice-bowls",
    "name": "Spice Bowls",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Spice Bowls from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Spice Bowls",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-045",
    "slug": "serving-bowls",
    "name": "Serving Bowls",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Serving Bowls from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Serving Bowls",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-046",
    "slug": "fruit-bowls",
    "name": "Fruit Bowls",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Fruit Bowls from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Fruit Bowls",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-047",
    "slug": "salad-bowls",
    "name": "Salad Bowls",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Salad Bowls from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Salad Bowls",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-048",
    "slug": "serving-trays",
    "name": "Serving Trays",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Serving Trays from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Serving Trays",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-049",
    "slug": "serving-platters",
    "name": "Serving Platters",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Serving Platters from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Serving Platters",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-050",
    "slug": "chopping-boards",
    "name": "Chopping Boards",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Chopping Boards from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Chopping Boards",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-051",
    "slug": "cutting-boards",
    "name": "Cutting Boards",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Cutting Boards from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Cutting Boards",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-052",
    "slug": "cheese-boards",
    "name": "Cheese Boards",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Cheese Boards from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Cheese Boards",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-053",
    "slug": "coasters",
    "name": "Coasters",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Coasters from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Coasters",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-054",
    "slug": "tabletop-accessories",
    "name": "Tabletop Accessories",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Tabletop Accessories from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Tabletop Accessories",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-055",
    "slug": "kitchen-countertops",
    "name": "Kitchen Countertops",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Kitchen Countertops from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Kitchen Countertops",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-056",
    "slug": "bar-counters",
    "name": "Bar Counters",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Bar Counters from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Bar Counters",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-057",
    "slug": "dining-tables",
    "name": "Dining Tables",
    "category": "05. MARBLE KITCHEN & DINING",
    "subcategory": "Kitchen & Dining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Dining Tables from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Dining Tables",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-058",
    "slug": "marble-dining-tables",
    "name": "Marble Dining Tables",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Dining Tables from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Dining Tables",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-059",
    "slug": "centre-tables",
    "name": "Centre Tables",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Centre Tables from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Centre Tables",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-060",
    "slug": "coffee-tables",
    "name": "Coffee Tables",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Coffee Tables from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Coffee Tables",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-061",
    "slug": "side-tables",
    "name": "Side Tables",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Side Tables from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Side Tables",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-062",
    "slug": "console-tables",
    "name": "Console Tables",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Console Tables from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Console Tables",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-063",
    "slug": "bedside-tables",
    "name": "Bedside Tables",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Bedside Tables from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Bedside Tables",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-064",
    "slug": "benches",
    "name": "Benches",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Benches from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Benches",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-065",
    "slug": "stools",
    "name": "Stools",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Stools from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Stools",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-066",
    "slug": "pedestals",
    "name": "Pedestals",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Pedestals from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Pedestals",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-067",
    "slug": "shelves-furniture",
    "name": "Shelves (Furniture)",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Shelves (Furniture) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Shelves (Furniture)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-068",
    "slug": "marble-plus-wood-furniture",
    "name": "Marble + Wood Furniture",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Marble, Wood",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble + Wood Furniture from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble + Wood Furniture",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-069",
    "slug": "marble-plus-metal-furniture",
    "name": "Marble + Metal Furniture",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Marble, Metal",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble + Metal Furniture from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble + Metal Furniture",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-070",
    "slug": "custom-furniture",
    "name": "Custom Furniture",
    "category": "19. MARBLE & NATURAL STONE FURNITURE",
    "subcategory": "Furniture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Custom Furniture from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Custom Furniture",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-071",
    "slug": "indoor-marble-planters",
    "name": "Indoor Marble Planters",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Indoor",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Indoor Marble Planters from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Indoor Marble Planters",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-072",
    "slug": "small-flower-pots",
    "name": "Small Flower Pots",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Indoor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Small Flower Pots from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Small Flower Pots",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-073",
    "slug": "table-planters",
    "name": "Table Planters",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Indoor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Table Planters from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Table Planters",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-074",
    "slug": "decorative-pots",
    "name": "Decorative Pots",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Indoor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Decorative Pots from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Decorative Pots",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-075",
    "slug": "pedestal-planters",
    "name": "Pedestal Planters",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Indoor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Pedestal Planters from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Pedestal Planters",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-076",
    "slug": "indoor-vases",
    "name": "Indoor Vases",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Indoor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Indoor Vases from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Indoor Vases",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-077",
    "slug": "large-marble-planters",
    "name": "Large Marble Planters",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Outdoor",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Large Marble Planters from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Large Marble Planters",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-078",
    "slug": "garden-planters",
    "name": "Garden Planters",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Outdoor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Garden Planters from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Garden Planters",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-079",
    "slug": "stone-pots",
    "name": "Stone Pots",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Outdoor",
    "material": "Natural Stone",
    "image": "/placeholder.png",
    "description": "Premium high-end Stone Pots from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Stone Pots",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-080",
    "slug": "garden-urns",
    "name": "Garden Urns",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Outdoor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Garden Urns from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Garden Urns",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-081",
    "slug": "large-outdoor-pots",
    "name": "Large Outdoor Pots",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Outdoor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Large Outdoor Pots from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Large Outdoor Pots",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-082",
    "slug": "sculptural-planters",
    "name": "Sculptural Planters",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Outdoor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Sculptural Planters from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Sculptural Planters",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-083",
    "slug": "custom-planters",
    "name": "Custom Planters",
    "category": "07. PLANTERS, POTS & BOTANICAL DÉCOR",
    "subcategory": "Outdoor",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Custom Planters from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Custom Planters",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-084",
    "slug": "home-mandirs",
    "name": "Home Mandirs",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Home Mandirs from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Home Mandirs",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-085",
    "slug": "marble-mandirs",
    "name": "Marble Mandirs",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Mandirs from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Mandirs",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-086",
    "slug": "pooja-chowki",
    "name": "Pooja Chowki",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Pooja Chowki from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Pooja Chowki",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-087",
    "slug": "pooja-platforms",
    "name": "Pooja Platforms",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Pooja Platforms from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Pooja Platforms",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-088",
    "slug": "marble-idols",
    "name": "Marble Idols",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Idols from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Idols",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-089",
    "slug": "diya-stands",
    "name": "Diya Stands",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Diya Stands from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Diya Stands",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-090",
    "slug": "deepak-stands",
    "name": "Deepak Stands",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Deepak Stands from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Deepak Stands",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-091",
    "slug": "pooja-thali",
    "name": "Pooja Thali",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Pooja Thali from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Pooja Thali",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-092",
    "slug": "incense-holders-pooja",
    "name": "Incense Holders (Pooja)",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Incense Holders (Pooja) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Incense Holders (Pooja)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-093",
    "slug": "temple-doors",
    "name": "Temple Doors",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Temple Doors from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Temple Doors",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-094",
    "slug": "temple-pillars",
    "name": "Temple Pillars",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Temple Pillars from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Temple Pillars",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-095",
    "slug": "temple-jali",
    "name": "Temple Jali",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Temple Jali from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Temple Jali",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-096",
    "slug": "temple-domes",
    "name": "Temple Domes",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Temple Domes from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Temple Domes",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-097",
    "slug": "temple-shikhar",
    "name": "Temple Shikhar",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Temple Shikhar from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Temple Shikhar",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-098",
    "slug": "complete-temples",
    "name": "Complete Temples",
    "category": "09. PUJA, TEMPLE & SPIRITUAL PRODUCTS",
    "subcategory": "Pooja & Temple",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Complete Temples from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Complete Temples",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-099",
    "slug": "indoor-fountains",
    "name": "Indoor Fountains",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Indoor Fountains from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Indoor Fountains",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-100",
    "slug": "outdoor-fountains",
    "name": "Outdoor Fountains",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Outdoor Fountains from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Outdoor Fountains",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-101",
    "slug": "marble-fountains",
    "name": "Marble Fountains",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Fountains from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Fountains",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-102",
    "slug": "stone-fountains",
    "name": "Stone Fountains",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Natural Stone",
    "image": "/placeholder.png",
    "description": "Premium high-end Stone Fountains from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Stone Fountains",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-103",
    "slug": "wall-fountains",
    "name": "Wall Fountains",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Wall Fountains from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Wall Fountains",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-104",
    "slug": "tiered-fountains",
    "name": "Tiered Fountains",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Tiered Fountains from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Tiered Fountains",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-105",
    "slug": "garden-fountains",
    "name": "Garden Fountains",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Garden Fountains from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Garden Fountains",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-106",
    "slug": "custom-fountains",
    "name": "Custom Fountains",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Custom Fountains from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Custom Fountains",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-107",
    "slug": "water-features",
    "name": "Water Features",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Water Features from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Water Features",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-108",
    "slug": "urli",
    "name": "Urli",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Urli from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Urli",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-109",
    "slug": "monumental-water-features",
    "name": "Monumental Water Features",
    "category": "13. FOUNTAINS & WATER FEATURES",
    "subcategory": "Fountains & Water Features",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Monumental Water Features from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Monumental Water Features",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-110",
    "slug": "garden-benches",
    "name": "Garden Benches",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Garden Benches from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Garden Benches",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-111",
    "slug": "stone-seating",
    "name": "Stone Seating",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Natural Stone",
    "image": "/placeholder.png",
    "description": "Premium high-end Stone Seating from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Stone Seating",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-112",
    "slug": "garden-tables",
    "name": "Garden Tables",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Garden Tables from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Garden Tables",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-113",
    "slug": "bird-baths",
    "name": "Bird Baths",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Bird Baths from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Bird Baths",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-114",
    "slug": "garden-sculptures",
    "name": "Garden Sculptures",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Garden Sculptures from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Garden Sculptures",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-115",
    "slug": "planters-landscape",
    "name": "Planters (Landscape)",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Planters (Landscape) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Planters (Landscape)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-116",
    "slug": "urns-landscape",
    "name": "Urns (Landscape)",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Urns (Landscape) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Urns (Landscape)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-117",
    "slug": "fountains-landscape",
    "name": "Fountains (Landscape)",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Fountains (Landscape) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Fountains (Landscape)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-118",
    "slug": "pathway-stones",
    "name": "Pathway Stones",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Pathway Stones from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Pathway Stones",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-119",
    "slug": "paving",
    "name": "Paving",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Paving from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Paving",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-120",
    "slug": "landscape-walls",
    "name": "Landscape Walls",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Landscape Walls from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Landscape Walls",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-121",
    "slug": "poolside-products",
    "name": "Poolside Products",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Poolside Products from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Poolside Products",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-122",
    "slug": "outdoor-d\u00e9cor",
    "name": "Outdoor D\u00e9cor",
    "category": "14. LANDSCAPE & OUTDOOR STONE",
    "subcategory": "Outdoor & Landscape",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Outdoor D\u00e9cor from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Outdoor D\u00e9cor",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-123",
    "slug": "reception-desks",
    "name": "Reception Desks",
    "category": "16. OFFICE & CORPORATE PRODUCTS",
    "subcategory": "Office & Corporate",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Reception Desks from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Reception Desks",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-124",
    "slug": "conference-tables",
    "name": "Conference Tables",
    "category": "16. OFFICE & CORPORATE PRODUCTS",
    "subcategory": "Office & Corporate",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Conference Tables from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Conference Tables",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-125",
    "slug": "executive-tables",
    "name": "Executive Tables",
    "category": "16. OFFICE & CORPORATE PRODUCTS",
    "subcategory": "Office & Corporate",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Executive Tables from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Executive Tables",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-126",
    "slug": "desk-accessories",
    "name": "Desk Accessories",
    "category": "16. OFFICE & CORPORATE PRODUCTS",
    "subcategory": "Office & Corporate",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Desk Accessories from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Desk Accessories",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-127",
    "slug": "name-plates",
    "name": "Name Plates",
    "category": "16. OFFICE & CORPORATE PRODUCTS",
    "subcategory": "Office & Corporate",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Name Plates from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Name Plates",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-128",
    "slug": "logo-panels",
    "name": "Logo Panels",
    "category": "16. OFFICE & CORPORATE PRODUCTS",
    "subcategory": "Office & Corporate",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Logo Panels from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Logo Panels",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-129",
    "slug": "awards",
    "name": "Awards",
    "category": "16. OFFICE & CORPORATE PRODUCTS",
    "subcategory": "Office & Corporate",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Awards from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Awards",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-130",
    "slug": "trophies",
    "name": "Trophies",
    "category": "16. OFFICE & CORPORATE PRODUCTS",
    "subcategory": "Office & Corporate",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Trophies from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Trophies",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-131",
    "slug": "corporate-gifts-office",
    "name": "Corporate Gifts (Office)",
    "category": "16. OFFICE & CORPORATE PRODUCTS",
    "subcategory": "Office & Corporate",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Corporate Gifts (Office) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Corporate Gifts (Office)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-132",
    "slug": "memorial-plaques",
    "name": "Memorial Plaques",
    "category": "16. OFFICE & CORPORATE PRODUCTS",
    "subcategory": "Office & Corporate",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Memorial Plaques from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Memorial Plaques",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-133",
    "slug": "marble-gifts",
    "name": "Marble Gifts",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Gifts from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Gifts",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-134",
    "slug": "corporate-gifts",
    "name": "Corporate Gifts",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Corporate Gifts from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Corporate Gifts",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-135",
    "slug": "wedding-gifts",
    "name": "Wedding Gifts",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Wedding Gifts from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Wedding Gifts",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-136",
    "slug": "housewarming-gifts",
    "name": "Housewarming Gifts",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Housewarming Gifts from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Housewarming Gifts",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-137",
    "slug": "executive-gifts",
    "name": "Executive Gifts",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Executive Gifts from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Executive Gifts",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-138",
    "slug": "desk-sets",
    "name": "Desk Sets",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Desk Sets from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Desk Sets",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-139",
    "slug": "coaster-sets",
    "name": "Coaster Sets",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Coaster Sets from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Coaster Sets",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-140",
    "slug": "tray-sets",
    "name": "Tray Sets",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Tray Sets from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Tray Sets",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-141",
    "slug": "candle-sets",
    "name": "Candle Sets",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Candle Sets from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Candle Sets",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-142",
    "slug": "decorative-sets",
    "name": "Decorative Sets",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Decorative Sets from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Decorative Sets",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-143",
    "slug": "personalized-products",
    "name": "Personalized Products",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Personalized Products from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Personalized Products",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-144",
    "slug": "luxury-collectibles",
    "name": "Luxury Collectibles",
    "category": "17. LUXURY GIFTS & CORPORATE GIFTS",
    "subcategory": "Gifts & Lifestyle",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Luxury Collectibles from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Luxury Collectibles",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-145",
    "slug": "columns",
    "name": "Columns",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Columns from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Columns",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-146",
    "slug": "pillars",
    "name": "Pillars",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Pillars from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Pillars",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-147",
    "slug": "capitals",
    "name": "Capitals",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Capitals from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Capitals",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-148",
    "slug": "bases",
    "name": "Bases",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Bases from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Bases",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-149",
    "slug": "cornices",
    "name": "Cornices",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Cornices from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Cornices",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-150",
    "slug": "mouldings",
    "name": "Mouldings",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Mouldings from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Mouldings",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-151",
    "slug": "architraves",
    "name": "Architraves",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Architraves from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Architraves",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-152",
    "slug": "door-surrounds",
    "name": "Door Surrounds",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Door Surrounds from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Door Surrounds",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-153",
    "slug": "window-surrounds",
    "name": "Window Surrounds",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Window Surrounds from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Window Surrounds",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-154",
    "slug": "staircases",
    "name": "Staircases",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Staircases from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Staircases",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-155",
    "slug": "balustrades",
    "name": "Balustrades",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Balustrades from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Balustrades",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-156",
    "slug": "handrails",
    "name": "Handrails",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Handrails from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Handrails",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-157",
    "slug": "jali",
    "name": "Jali",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Jali from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Jali",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-158",
    "slug": "screens",
    "name": "Screens",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Screens from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Screens",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-159",
    "slug": "wall-panels",
    "name": "Wall Panels",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Wall Panels from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Wall Panels",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-160",
    "slug": "facades",
    "name": "Facades",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Facades from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Facades",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-161",
    "slug": "fireplace-surrounds",
    "name": "Fireplace Surrounds",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Fireplace Surrounds from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Fireplace Surrounds",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-162",
    "slug": "flooring",
    "name": "Flooring",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Flooring from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Flooring",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-163",
    "slug": "wall-cladding",
    "name": "Wall Cladding",
    "category": "10. ARCHITECTURAL STONE",
    "subcategory": "Architectural Stone",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Wall Cladding from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Wall Cladding",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-164",
    "slug": "hindu-temples",
    "name": "Hindu Temples",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Temple Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Hindu Temples from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Hindu Temples",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-165",
    "slug": "jain-temples",
    "name": "Jain Temples",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Temple Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Jain Temples from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Jain Temples",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-166",
    "slug": "temple-pillars-arch",
    "name": "Temple Pillars (Arch)",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Temple Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Temple Pillars (Arch) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Temple Pillars (Arch)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-167",
    "slug": "temple-jali-arch",
    "name": "Temple Jali (Arch)",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Temple Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Temple Jali (Arch) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Temple Jali (Arch)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-168",
    "slug": "temple-doors-arch",
    "name": "Temple Doors (Arch)",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Temple Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Temple Doors (Arch) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Temple Doors (Arch)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-169",
    "slug": "shikhar",
    "name": "Shikhar",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Temple Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Shikhar from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Shikhar",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-170",
    "slug": "domes",
    "name": "Domes",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Temple Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Domes from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Domes",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-171",
    "slug": "chhatris",
    "name": "Chhatris",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Temple Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Chhatris from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Chhatris",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-172",
    "slug": "torans",
    "name": "Torans",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Temple Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Torans from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Torans",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-173",
    "slug": "mandap-elements",
    "name": "Mandap Elements",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Temple Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Mandap Elements from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Mandap Elements",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-174",
    "slug": "heritage-replication",
    "name": "Heritage Replication",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Heritage Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Heritage Replication from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Heritage Replication",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-175",
    "slug": "restoration-components",
    "name": "Restoration Components",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Heritage Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Restoration Components from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Restoration Components",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-176",
    "slug": "traditional-rajasthani-architecture",
    "name": "Traditional Rajasthani Architecture",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Heritage Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Traditional Rajasthani Architecture from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Traditional Rajasthani Architecture",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-177",
    "slug": "carved-stone-architecture",
    "name": "Carved Stone Architecture",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Heritage Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Carved Stone Architecture from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Carved Stone Architecture",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-178",
    "slug": "historical-architectural-elements",
    "name": "Historical Architectural Elements",
    "category": "11. HERITAGE, TEMPLE & TRADITIONAL ARCHITECTURE",
    "subcategory": "Heritage Architecture",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Historical Architectural Elements from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Historical Architectural Elements",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-179",
    "slug": "marble-statues",
    "name": "Marble Statues",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Statues from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Statues",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-180",
    "slug": "stone-statues",
    "name": "Stone Statues",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Natural Stone",
    "image": "/placeholder.png",
    "description": "Premium high-end Stone Statues from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Stone Statues",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-181",
    "slug": "human-figures",
    "name": "Human Figures",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Human Figures from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Human Figures",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-182",
    "slug": "portraits",
    "name": "Portraits",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Portraits from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Portraits",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-183",
    "slug": "busts",
    "name": "Busts",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Busts from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Busts",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-184",
    "slug": "religious-sculptures",
    "name": "Religious Sculptures",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Religious Sculptures from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Religious Sculptures",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-185",
    "slug": "animal-sculptures",
    "name": "Animal Sculptures",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Animal Sculptures from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Animal Sculptures",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-186",
    "slug": "bird-sculptures",
    "name": "Bird Sculptures",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Bird Sculptures from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Bird Sculptures",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-187",
    "slug": "abstract-sculptures",
    "name": "Abstract Sculptures",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Abstract Sculptures from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Abstract Sculptures",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-188",
    "slug": "contemporary-sculptures",
    "name": "Contemporary Sculptures",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Contemporary Sculptures from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Contemporary Sculptures",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-189",
    "slug": "classical-sculptures",
    "name": "Classical Sculptures",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Classical Sculptures from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Classical Sculptures",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-190",
    "slug": "garden-sculptures-sculptures",
    "name": "Garden Sculptures (Sculptures)",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Garden Sculptures (Sculptures) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Garden Sculptures (Sculptures)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-191",
    "slug": "monumental-sculptures",
    "name": "Monumental Sculptures",
    "category": "12. MARBLE & STONE SCULPTURE",
    "subcategory": "Sculptures",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Monumental Sculptures from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Monumental Sculptures",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-192",
    "slug": "public-sculptures",
    "name": "Public Sculptures",
    "category": "20. MONUMENTS, MEMORIALS & PUBLIC ART",
    "subcategory": "Public Art",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Public Sculptures from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Public Sculptures",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-193",
    "slug": "institutional-art",
    "name": "Institutional Art",
    "category": "20. MONUMENTS, MEMORIALS & PUBLIC ART",
    "subcategory": "Public Art",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Institutional Art from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Institutional Art",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-194",
    "slug": "corporate-art",
    "name": "Corporate Art",
    "category": "20. MONUMENTS, MEMORIALS & PUBLIC ART",
    "subcategory": "Public Art",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Corporate Art from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Corporate Art",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-195",
    "slug": "hotel-art",
    "name": "Hotel Art",
    "category": "15. HOSPITALITY PRODUCTS",
    "subcategory": "Public Art",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Hotel Art from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Hotel Art",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-196",
    "slug": "resort-art",
    "name": "Resort Art",
    "category": "15. HOSPITALITY PRODUCTS",
    "subcategory": "Public Art",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Resort Art from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Resort Art",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-197",
    "slug": "monumental-installations",
    "name": "Monumental Installations",
    "category": "20. MONUMENTS, MEMORIALS & PUBLIC ART",
    "subcategory": "Public Art",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Monumental Installations from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Monumental Installations",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-198",
    "slug": "marble-quarrying",
    "name": "Marble Quarrying",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Marble Mining",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Quarrying from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Quarrying",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-199",
    "slug": "marble-block-extraction",
    "name": "Marble Block Extraction",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Marble Mining",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Block Extraction from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Block Extraction",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-200",
    "slug": "quarry-development-marble",
    "name": "Quarry Development (Marble)",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Marble Mining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Quarry Development (Marble) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Quarry Development (Marble)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-201",
    "slug": "rough-block-production-marble",
    "name": "Rough Block Production (Marble)",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Marble Mining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Rough Block Production (Marble) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Rough Block Production (Marble)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-202",
    "slug": "block-selection",
    "name": "Block Selection",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Marble Mining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Block Selection from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Block Selection",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-203",
    "slug": "granite-quarrying",
    "name": "Granite Quarrying",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Granite Mining",
    "material": "Granite",
    "image": "/placeholder.png",
    "description": "Premium high-end Granite Quarrying from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Granite Quarrying",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-204",
    "slug": "granite-block-extraction",
    "name": "Granite Block Extraction",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Granite Mining",
    "material": "Granite",
    "image": "/placeholder.png",
    "description": "Premium high-end Granite Block Extraction from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Granite Block Extraction",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-205",
    "slug": "quarry-development-granite",
    "name": "Quarry Development (Granite)",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Granite Mining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Quarry Development (Granite) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Quarry Development (Granite)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-206",
    "slug": "rough-block-production-granite",
    "name": "Rough Block Production (Granite)",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Granite Mining",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Rough Block Production (Granite) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Rough Block Production (Granite)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-207",
    "slug": "stone-excavation",
    "name": "Stone Excavation",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Stone Excavation",
    "material": "Natural Stone",
    "image": "/placeholder.png",
    "description": "Premium high-end Stone Excavation from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Stone Excavation",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-208",
    "slug": "rock-cutting",
    "name": "Rock Cutting",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Stone Excavation",
    "material": "Natural Stone",
    "image": "/placeholder.png",
    "description": "Premium high-end Rock Cutting from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Rock Cutting",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-209",
    "slug": "quarry-operations",
    "name": "Quarry Operations",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Stone Excavation",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Quarry Operations from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Quarry Operations",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-210",
    "slug": "overburden-removal",
    "name": "Overburden Removal",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Stone Excavation",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Overburden Removal from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Overburden Removal",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-211",
    "slug": "block-recovery",
    "name": "Block Recovery",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Stone Excavation",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Block Recovery from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Block Recovery",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-212",
    "slug": "stone-sorting",
    "name": "Stone Sorting",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Stone Excavation",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Stone Sorting from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Stone Sorting",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-213",
    "slug": "quarry-development",
    "name": "Quarry Development",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Quarry Services",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Quarry Development from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Quarry Development",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-214",
    "slug": "quarry-operations-services",
    "name": "Quarry Operations (Services)",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Quarry Services",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Quarry Operations (Services) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Quarry Operations (Services)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-215",
    "slug": "stone-supply",
    "name": "Stone Supply",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Quarry Services",
    "material": "Natural Stone",
    "image": "/placeholder.png",
    "description": "Premium high-end Stone Supply from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Stone Supply",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-216",
    "slug": "block-sourcing",
    "name": "Block Sourcing",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Quarry Services",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Block Sourcing from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Block Sourcing",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-217",
    "slug": "quarry-project-support",
    "name": "Quarry Project Support",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Quarry Services",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Quarry Project Support from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Quarry Project Support",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-218",
    "slug": "quarry-consulting",
    "name": "Quarry Consulting",
    "category": "01. MINING, QUARRYING & STONE EXCAVATION",
    "subcategory": "Quarry Services",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Quarry Consulting from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Quarry Consulting",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-219",
    "slug": "block-cutting",
    "name": "Block Cutting",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Block Cutting from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Block Cutting",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-220",
    "slug": "slab-cutting",
    "name": "Slab Cutting",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Slab Cutting from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Slab Cutting",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-221",
    "slug": "cut-to-size",
    "name": "Cut-to-Size",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Cut-to-Size from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Cut-to-Size",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-222",
    "slug": "cnc-cutting",
    "name": "CNC Cutting",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end CNC Cutting from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium CNC Cutting",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-223",
    "slug": "cnc-carving",
    "name": "CNC Carving",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end CNC Carving from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium CNC Carving",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-224",
    "slug": "waterjet",
    "name": "Waterjet",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Waterjet from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Waterjet",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-225",
    "slug": "hand-carving",
    "name": "Hand Carving",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Hand Carving from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Hand Carving",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-226",
    "slug": "edge-profiling",
    "name": "Edge Profiling",
    "category": "03. STONE PROCESSING & FINISHING",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Edge Profiling from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Edge Profiling",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-227",
    "slug": "polishing",
    "name": "Polishing",
    "category": "03. STONE PROCESSING & FINISHING",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Polishing from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Polishing",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-228",
    "slug": "honing",
    "name": "Honing",
    "category": "03. STONE PROCESSING & FINISHING",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Honing from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Honing",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-229",
    "slug": "brushing",
    "name": "Brushing",
    "category": "03. STONE PROCESSING & FINISHING",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Brushing from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Brushing",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-230",
    "slug": "sandblasting",
    "name": "Sandblasting",
    "category": "03. STONE PROCESSING & FINISHING",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Sandblasting from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Sandblasting",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-231",
    "slug": "antique-finishing",
    "name": "Antique Finishing",
    "category": "03. STONE PROCESSING & FINISHING",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Antique Finishing from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Antique Finishing",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-232",
    "slug": "chiselled-finishing",
    "name": "Chiselled Finishing",
    "category": "03. STONE PROCESSING & FINISHING",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Chiselled Finishing from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Chiselled Finishing",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-233",
    "slug": "assembly",
    "name": "Assembly",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Assembly from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Assembly",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-234",
    "slug": "quality-inspection",
    "name": "Quality Inspection",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Quality Inspection from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Quality Inspection",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-235",
    "slug": "export-packaging",
    "name": "Export Packaging",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Manufacturing",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Export Packaging from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Export Packaging",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-236",
    "slug": "pietra-dura",
    "name": "Pietra Dura",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Pietra Dura from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Pietra Dura",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-237",
    "slug": "marble-inlay",
    "name": "Marble Inlay",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Inlay from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Inlay",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-238",
    "slug": "stone-inlay",
    "name": "Stone Inlay",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Natural Stone",
    "image": "/placeholder.png",
    "description": "Premium high-end Stone Inlay from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Stone Inlay",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-239",
    "slug": "mosaic",
    "name": "Mosaic",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Mosaic from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Mosaic",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-240",
    "slug": "waterjet-mosaic",
    "name": "Waterjet Mosaic",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Waterjet Mosaic from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Waterjet Mosaic",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-241",
    "slug": "floor-inlay",
    "name": "Floor Inlay",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Floor Inlay from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Floor Inlay",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-242",
    "slug": "wall-inlay",
    "name": "Wall Inlay",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Wall Inlay from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Wall Inlay",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-243",
    "slug": "tabletop-inlay",
    "name": "Tabletop Inlay",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Tabletop Inlay from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Tabletop Inlay",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-244",
    "slug": "furniture-inlay",
    "name": "Furniture Inlay",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Furniture Inlay from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Furniture Inlay",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-245",
    "slug": "decorative-panels",
    "name": "Decorative Panels",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Decorative Panels from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Decorative Panels",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-246",
    "slug": "custom-stone-artwork",
    "name": "Custom Stone Artwork",
    "category": "18. INLAY, MOSAIC & DECORATIVE STONE ART",
    "subcategory": "Inlay & Mosaic",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Custom Stone Artwork from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Custom Stone Artwork",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-247",
    "slug": "custom-product-design",
    "name": "Custom Product Design",
    "category": "21. CUSTOM PROJECTS & BESPOKE MANUFACTURING",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Custom Product Design from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Custom Product Design",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-248",
    "slug": "custom-dimensions",
    "name": "Custom Dimensions",
    "category": "21. CUSTOM PROJECTS & BESPOKE MANUFACTURING",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Custom Dimensions from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Custom Dimensions",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-249",
    "slug": "custom-shapes",
    "name": "Custom Shapes",
    "category": "21. CUSTOM PROJECTS & BESPOKE MANUFACTURING",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Custom Shapes from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Custom Shapes",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-250",
    "slug": "custom-stone-selection",
    "name": "Custom Stone Selection",
    "category": "21. CUSTOM PROJECTS & BESPOKE MANUFACTURING",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Custom Stone Selection from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Custom Stone Selection",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-251",
    "slug": "prototype-development",
    "name": "Prototype Development",
    "category": "23. STONE RESEARCH, DESIGN & DEVELOPMENT",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Prototype Development from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Prototype Development",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-252",
    "slug": "small-batch-manufacturing",
    "name": "Small-Batch Manufacturing",
    "category": "21. CUSTOM PROJECTS & BESPOKE MANUFACTURING",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Small-Batch Manufacturing from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Small-Batch Manufacturing",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-253",
    "slug": "bulk-manufacturing",
    "name": "Bulk Manufacturing",
    "category": "25. MANUFACTURING & PRODUCTION SERVICES",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Bulk Manufacturing from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Bulk Manufacturing",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-254",
    "slug": "oem-manufacturing",
    "name": "OEM Manufacturing",
    "category": "21. CUSTOM PROJECTS & BESPOKE MANUFACTURING",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end OEM Manufacturing from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium OEM Manufacturing",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-255",
    "slug": "private-label",
    "name": "Private Label",
    "category": "21. CUSTOM PROJECTS & BESPOKE MANUFACTURING",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Private Label from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Private Label",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-256",
    "slug": "architect-specifications",
    "name": "Architect Specifications",
    "category": "24. DIGITAL DESIGN & VISUALIZATION",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Architect Specifications from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Architect Specifications",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-257",
    "slug": "interior-designer-projects",
    "name": "Interior Designer Projects",
    "category": "04. HOME INTERIOR MARBLE PRODUCTS",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Interior Designer Projects from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Interior Designer Projects",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-258",
    "slug": "hospitality-projects",
    "name": "Hospitality Projects",
    "category": "15. HOSPITALITY PRODUCTS",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Hospitality Projects from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Hospitality Projects",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-259",
    "slug": "retailer-collections",
    "name": "Retailer Collections",
    "category": "21. CUSTOM PROJECTS & BESPOKE MANUFACTURING",
    "subcategory": "Custom / OEM / Private Label",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Retailer Collections from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Retailer Collections",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-260",
    "slug": "marble-blocks",
    "name": "Marble Blocks",
    "category": "02. NATURAL STONE & RAW MATERIAL",
    "subcategory": "Global Supply",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Blocks from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Blocks",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-261",
    "slug": "granite-blocks",
    "name": "Granite Blocks",
    "category": "02. NATURAL STONE & RAW MATERIAL",
    "subcategory": "Global Supply",
    "material": "Granite",
    "image": "/placeholder.png",
    "description": "Premium high-end Granite Blocks from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Granite Blocks",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-262",
    "slug": "marble-slabs",
    "name": "Marble Slabs",
    "category": "02. NATURAL STONE & RAW MATERIAL",
    "subcategory": "Global Supply",
    "material": "Marble",
    "image": "/placeholder.png",
    "description": "Premium high-end Marble Slabs from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Marble Slabs",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-263",
    "slug": "granite-slabs",
    "name": "Granite Slabs",
    "category": "02. NATURAL STONE & RAW MATERIAL",
    "subcategory": "Global Supply",
    "material": "Granite",
    "image": "/placeholder.png",
    "description": "Premium high-end Granite Slabs from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Granite Slabs",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-264",
    "slug": "sandstone",
    "name": "Sandstone",
    "category": "02. NATURAL STONE & RAW MATERIAL",
    "subcategory": "Global Supply",
    "material": "Sandstone",
    "image": "/placeholder.png",
    "description": "Premium high-end Sandstone from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Sandstone",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-265",
    "slug": "natural-stone",
    "name": "Natural Stone",
    "category": "02. NATURAL STONE & RAW MATERIAL",
    "subcategory": "Global Supply",
    "material": "Natural Stone",
    "image": "/placeholder.png",
    "description": "Premium high-end Natural Stone from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Natural Stone",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-266",
    "slug": "finished-products",
    "name": "Finished Products",
    "category": "22. EXPORT & GLOBAL STONE SUPPLY",
    "subcategory": "Global Supply",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Finished Products from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Finished Products",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-267",
    "slug": "custom-products",
    "name": "Custom Products",
    "category": "22. EXPORT & GLOBAL STONE SUPPLY",
    "subcategory": "Global Supply",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Custom Products from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Custom Products",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-268",
    "slug": "oem-supply",
    "name": "OEM Supply",
    "category": "22. EXPORT & GLOBAL STONE SUPPLY",
    "subcategory": "Global Supply",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end OEM Supply from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium OEM Supply",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-269",
    "slug": "private-label-global",
    "name": "Private Label (Global)",
    "category": "22. EXPORT & GLOBAL STONE SUPPLY",
    "subcategory": "Global Supply",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Private Label (Global) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Private Label (Global)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-270",
    "slug": "project-supply",
    "name": "Project Supply",
    "category": "22. EXPORT & GLOBAL STONE SUPPLY",
    "subcategory": "Global Supply",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Project Supply from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Project Supply",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-271",
    "slug": "export-packaging-global",
    "name": "Export Packaging (Global)",
    "category": "22. EXPORT & GLOBAL STONE SUPPLY",
    "subcategory": "Global Supply",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end Export Packaging (Global) from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium Export Packaging (Global)",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  },
  {
    "id": "p-272",
    "slug": "international-shipping-support",
    "name": "International Shipping Support",
    "category": "22. EXPORT & GLOBAL STONE SUPPLY",
    "subcategory": "Global Supply",
    "material": "Various",
    "image": "/placeholder.png",
    "description": "Premium high-end International Shipping Support from AGES ART. Exquisitely crafted with attention to detail.",
    "shortDescription": "Premium International Shipping Support",
    "applications": [
      "Residential",
      "Commercial",
      "Hospitality",
      "Luxury Homes"
    ],
    "customization": [
      "Standard Size",
      "Custom Size",
      "Material Selection",
      "Finish Selection"
    ]
  }
];
