/* Default content. Edits made in /admin override this. */
window.DEFAULTS = {
 "dressTypes": [
  {
   "name": "Anarkali Set",
   "image": "assets/images/model-anarkali.jpg"
  },
  {
   "name": "Lehenga Set",
   "image": "assets/images/col-lehenga.jpg"
  },
  {
   "name": "Sharara Suit",
   "image": "assets/images/col-sharara.jpg"
  },
  {
   "name": "Saree / Pre-Draped",
   "image": "assets/images/col-saree.jpg"
  },
  {
   "name": "Party Wear Dress",
   "image": "assets/images/col-partywear.jpg"
  },
  {
   "name": "Evening Gown",
   "image": "assets/images/col-velvet.jpg"
  },
  {
   "name": "Kurti & Palazzo",
   "image": "assets/images/arrival-anarkali.jpg"
  },
  {
   "name": "Gharara Suit",
   "image": "assets/images/arrival-sharara.jpg"
  },
  {
   "name": "Indo-Western Fusion",
   "image": "assets/images/col-indowestern.jpg"
  }
 ],
 "colors": [
  {
   "name": "Royal Navy",
   "hex": "#1B2E59",
   "filter": "hue-rotate(0deg) saturate(1)"
  },
  {
   "name": "Deep Maroon",
   "hex": "#6E1D2A",
   "filter": "hue-rotate(125deg) saturate(1.15)"
  },
  {
   "name": "Emerald Green",
   "hex": "#145940",
   "filter": "hue-rotate(-70deg) saturate(1.1)"
  },
  {
   "name": "Crimson Red",
   "hex": "#9E1B32",
   "filter": "hue-rotate(135deg) saturate(1.25)"
  },
  {
   "name": "Blush Pink",
   "hex": "#E6B8BE",
   "filter": "hue-rotate(110deg) brightness(1.18) saturate(0.75)"
  },
  {
   "name": "Midnight Black",
   "hex": "#1A1A1D",
   "filter": "grayscale(0.95) brightness(0.78)"
  },
  {
   "name": "Antique Gold",
   "hex": "#B89456",
   "filter": "sepia(0.65) brightness(1.08) saturate(1.2)"
  },
  {
   "name": "Royal Blue",
   "hex": "#23479E",
   "filter": "hue-rotate(5deg) saturate(1.25)"
  },
  {
   "name": "Ivory Cream",
   "hex": "#F3EDE0",
   "filter": "grayscale(0.7) brightness(1.28)"
  },
  {
   "name": "Mustard Yellow",
   "hex": "#CFA032",
   "filter": "sepia(0.85) hue-rotate(-10deg) saturate(1.5)"
  },
  {
   "name": "Teal",
   "hex": "#16697A",
   "filter": "hue-rotate(-40deg) saturate(1.1)"
  },
  {
   "name": "Plum",
   "hex": "#58214F",
   "filter": "hue-rotate(65deg) saturate(1.15)"
  }
 ],
 "fibres": [
  {
   "id": "silk",
   "name": "Pure Silk",
   "desc": "Rich lustrous sheen, heavy fluid drape",
   "img": "assets/images/swatch-silk.jpg",
   "note": "100% Mulberry Silk — Luminous luster, fluid drape & crisp zari reflection.",
   "sheen": "brightness(1) contrast(1)",
   "overlay": "linear-gradient(125deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 45%, rgba(255,255,255,0.22) 100%)",
   "drape": 95,
   "breath": 75,
   "gsm": "75 GSM"
  },
  {
   "id": "velvet",
   "name": "Royal Velvet",
   "desc": "Plush soft texture, heavyweight drape",
   "img": "assets/images/swatch-velvet.jpg",
   "note": "Plush Royal Velvet — Deep matte-plush absorption, rich shadows & structured fall.",
   "sheen": "brightness(0.88) contrast(1.18) saturate(1.2)",
   "overlay": "radial-gradient(circle at 50% 40%, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.35) 100%)",
   "drape": 72,
   "breath": 35,
   "gsm": "240 GSM"
  },
  {
   "id": "georgette",
   "name": "Georgette & Chiffon",
   "desc": "Lightweight, crinkled sheer texture",
   "img": "assets/images/swatch-georgette.jpg",
   "note": "Georgette & Chiffon — Airy, soft crinkled weave with subtle light diffusion.",
   "sheen": "brightness(1.06) contrast(0.95)",
   "overlay": "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 100%)",
   "drape": 98,
   "breath": 90,
   "gsm": "45 GSM"
  },
  {
   "id": "organza",
   "name": "Crisp Organza",
   "desc": "Structured sheer volume & crisp sheen",
   "img": "assets/images/swatch-organza.jpg",
   "note": "Crisp Organza — Translucent structured flare with delicate iridescent highlights.",
   "sheen": "brightness(1.12) contrast(1.02) saturate(0.9)",
   "overlay": "linear-gradient(135deg, rgba(255,255,255,0.32) 0%, transparent 50%, rgba(255,255,255,0.24) 100%)",
   "drape": 62,
   "breath": 88,
   "gsm": "35 GSM"
  },
  {
   "id": "linen",
   "name": "Linen-Cotton Blend",
   "desc": "Natural matte slub, relaxed drape",
   "img": "assets/images/swatch-linen.jpg",
   "note": "Linen-Cotton Blend — Breathable organic matte finish with relaxed artisanal texture.",
   "sheen": "brightness(1.02) contrast(0.92) saturate(0.82)",
   "overlay": "repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 4px)",
   "drape": 68,
   "breath": 96,
   "gsm": "120 GSM"
  }
 ],
 "accessories": [
  {
   "tab": "Jewelry",
   "items": [
    {
     "name": "Kundan Choker & Jhumkas",
     "price": "$65"
    },
    {
     "name": "Polki Bangles Set",
     "price": "$35"
    },
    {
     "name": "Maang Tikka",
     "price": "$22"
    },
    {
     "name": "Kamarbandh Waist Belt",
     "price": "$40"
    }
   ]
  },
  {
   "tab": "Bags & Clutches",
   "items": [
    {
     "name": "Zardozi Silk Potli",
     "price": "$45"
    },
    {
     "name": "Embroidered Clutch",
     "price": "$38"
    },
    {
     "name": "Gold Minaudière",
     "price": "$52"
    }
   ]
  },
  {
   "tab": "Footwear",
   "items": [
    {
     "name": "Embellished Mojari Juttis",
     "price": "$42"
    },
    {
     "name": "Metallic Block Heels",
     "price": "$58"
    },
    {
     "name": "Traditional Kolhapuris",
     "price": "$34"
    }
   ]
  },
  {
   "tab": "Dupattas / Belts",
   "items": [
    {
     "name": "Banarasi Silk Dupatta",
     "price": "$75"
    },
    {
     "name": "Embroidered Shawl",
     "price": "$88"
    }
   ]
  },
  {
   "tab": "Hair & Extras",
   "items": [
    {
     "name": "Fresh Jasmine Gajra",
     "price": "$12"
    },
    {
     "name": "Beaded Hairpins",
     "price": "$18"
    }
   ]
  }
 ],
 "equipped": [
  "Kundan Choker & Jhumkas",
  "Embellished Mojari Juttis",
  "Zardozi Silk Potli"
 ],
 "arrivals": [
  {
   "name": "Gul-e-Noor Anarkali Set",
   "fabric": "Pure Mulberry Silk",
   "price": "$345 / ₹28,500",
   "img": "assets/images/arrival-anarkali.jpg"
  },
  {
   "name": "Zoya Embroidered Lehenga",
   "fabric": "Plush Royal Velvet",
   "price": "$420 / ₹34,800",
   "img": "assets/images/arrival-lehenga.jpg"
  },
  {
   "name": "Meher Floral Organza Saree",
   "fabric": "Crisp Organza",
   "price": "$295 / ₹24,200",
   "img": "assets/images/arrival-saree.jpg"
  },
  {
   "name": "Noor-ul-Ain Sharara Suit",
   "fabric": "Georgette & Zari",
   "price": "$310 / ₹25,600",
   "img": "assets/images/arrival-sharara.jpg"
  }
 ],
 "collections": [
  {
   "name": "Bridal Couture",
   "type": "Bridal",
   "count": "64 Masterpieces",
   "fabric": "Pure Silk & Zardozi",
   "img": "assets/images/col-bridal.jpg"
  },
  {
   "name": "Royal Anarkali Sets",
   "type": "Anarkali",
   "count": "52 Designs",
   "fabric": "Pure Banarasi Silk",
   "img": "assets/images/col-anarkali.jpg"
  },
  {
   "name": "Lehenga & Choli",
   "type": "Lehenga",
   "count": "48 Designs",
   "fabric": "Silk & Georgette",
   "img": "assets/images/col-lehenga.jpg"
  },
  {
   "name": "Sharara & Gharara",
   "type": "Sharara",
   "count": "38 Designs",
   "fabric": "Georgette & Chiffon",
   "img": "assets/images/col-sharara.jpg"
  },
  {
   "name": "Designer Party Wear",
   "type": "Party Wear",
   "count": "48 Glamorous Styles",
   "fabric": "Party Wear • Sequin & Silk",
   "img": "assets/images/col-partywear.jpg"
  },
  {
   "name": "Handwoven Sarees",
   "type": "Saree",
   "count": "56 Heirloom Pieces",
   "fabric": "100% Handwoven Silk",
   "img": "assets/images/col-saree.jpg"
  },
  {
   "name": "Indo-Western Fusion",
   "type": "Indo-Western",
   "count": "32 Contemporary Cuts",
   "fabric": "Silk & Organza Blend",
   "img": "assets/images/col-indowestern.jpg"
  },
  {
   "name": "Festive Velvet Edit",
   "type": "Velvet",
   "count": "42 Luxury Styles",
   "fabric": "Plush Royal Velvet",
   "img": "assets/images/col-velvet.jpg"
  },
  {
   "name": "Kurti & Palazzo Sets",
   "type": "Kurti",
   "count": "44 Everyday Luxe",
   "fabric": "Linen-Cotton & Silk",
   "img": "assets/images/arrival-anarkali.jpg"
  },
  {
   "name": "Evening & Reception Gowns",
   "type": "Gown",
   "count": "29 Couture Gowns",
   "fabric": "Velvet & Sequin Silk",
   "img": "assets/images/model-anarkali.jpg"
  },
  {
   "name": "Heritage Gharara Edit",
   "type": "Gharara",
   "count": "26 Festive Sets",
   "fabric": "Georgette & Zari",
   "img": "assets/images/arrival-sharara.jpg"
  },
  {
   "name": "Floral Organza Sarees",
   "type": "Saree",
   "count": "34 Sheer Classics",
   "fabric": "Crisp Organza",
   "img": "assets/images/arrival-saree.jpg"
  },
  {
   "name": "Cocktail Party Wear",
   "type": "Party Wear",
   "count": "36 Evening Styles",
   "fabric": "Shimmer Georgette",
   "img": "assets/images/arrival-lehenga.jpg"
  },
  {
   "name": "Festive Kaftans",
   "type": "Kaftan",
   "count": "24 Resort & Eid Cuts",
   "fabric": "Chiffon & Pure Silk",
   "img": "assets/images/col-indowestern.jpg"
  }
 ],
 "addons": [
  {
   "name": "Polki Bangles Set",
   "usd": 35,
   "inr": 2800
  },
  {
   "name": "Zardozi Silk Potli",
   "usd": 45,
   "inr": 3600
  },
  {
   "name": "Maang Tikka",
   "usd": 22,
   "inr": 1800
  }
 ],
 "rack": [
  {
   "button": "Gul-e-Noor Silk Anarkali",
   "caption": "Gul-e-Noor Anarkali",
   "image": "assets/images/model-anarkali.jpg"
  },
  {
   "button": "Zoya Embroidered Velvet Lehenga",
   "caption": "Zoya Velvet Lehenga",
   "image": "assets/images/arrival-lehenga.jpg"
  },
  {
   "button": "Meher Floral Organza Saree",
   "caption": "Meher Organza Saree",
   "image": "assets/images/arrival-saree.jpg"
  },
  {
   "button": "Designer Party Wear Sequin Saree",
   "caption": "Designer Party Wear",
   "image": "assets/images/col-partywear.jpg"
  }
 ],
 "settings": {
  "lookName": "Gul-e-Noor",
  "tryUsd": 345,
  "tryInr": 28500,
  "customUsd": 425,
  "customInr": 34500,
  "bespoke": "assets/images/cart-bespoke.jpg",
  "accessory": "assets/images/col-partywear.jpg"
 },
 "cart": [
  {
   "title": "Gul-e-Noor Embroidered Anarkali",
   "type": "Ready-to-Wear",
   "style": "Anarkali Gown Set",
   "fibre": "Pure Silk",
   "color": "Royal Navy",
   "details": "Size: M (Natural Fit) • Accessories: Kundan Choker, Mojari Juttis",
   "usd": 345,
   "inr": 28500,
   "qty": 1,
   "img": "assets/images/model-anarkali.jpg"
  },
  {
   "title": "Custom Bespoke Lehenga Choli",
   "type": "Custom Couture Studio",
   "style": "Lehenga & Choli",
   "fibre": "Royal Velvet",
   "color": "Deep Maroon",
   "details": "Sweetheart Neckline • Zardozi • Bust: 34\", Waist: 28\", Length: 42\"",
   "usd": 425,
   "inr": 34500,
   "qty": 1,
   "img": "assets/images/cart-bespoke.jpg"
  }
 ]
};
