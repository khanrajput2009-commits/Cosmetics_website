/* One source for every product and service. Edit here to add, rename or replace photos.
   img: path under assets/images/products/ (null = "photo coming soon" panel). */
window.JA_CATEGORIES = [
  {id:'color', name:'Color Cosmetics', img:'color-cosmetics/lipstick', text:'Shade-true lip, face, eye and nail formulas with the texture and payoff your market expects.'},
  {id:'personal', name:'Personal Care', img:'personal-care/cream', text:'Hair, skin and body care built around feel, performance and stability.'},
  {id:'home', name:'Home Care', img:'home-care/household', text:'Cleaning formulas balanced for performance, safety in use and cost.'},
  {id:'perfume', name:'Perfumes & Aerosols', img:'perfumes-aerosols/perfume', text:'Fragrance and aerosol systems designed around the pack and the spray.'}
];
(function(){
  var list = [];
  function add(cat, folder, rows){ rows.forEach(function(r){
    list.push({id:r[0].toLowerCase().replace(/[^a-z]+/g,'-').replace(/-$/,''), name:r[0], cat:cat, img:r[1] ? folder+'/'+r[1] : null, text:r[2]});
  }); }
  add('color','color-cosmetics',[
    ['Lipstick','lipstick','Cream or matte bullets developed for even colour, glide and comfortable wear.'],
    ['Matte Lipstick','matte-lipstick','Long-wear matte structure with a soft, non-drying after-feel as the target.'],
    ['Lip Gloss','lip-gloss','Clear to tinted glosses with controlled shine, cushion and low stickiness.'],
    ['Lip Tint','lip-tint','Lightweight liquid tints with even transfer and a buildable shade range.'],
    ['Foundation','foundation','Liquid and cream bases with coverage, finish and undertones matched to your brief.'],
    ['Mascara','mascara','Volume, length or definition systems developed around your brush and pack.'],
    ['Blush','blush','Cream, liquid and powder blush with smooth, even pigment release.'],
    ['Highlighter','highlighter','Fine pearl systems for a soft, controlled glow.'],
    ['Face Powder','face-powder','Loose and pressed powders with smooth pay-off and oil control.'],
    ['Nail Polish','nail-polish','Nail colour with levelling, gloss, drying time and shade consistency in focus.']
  ]);
  add('personal','personal-care',[
    ['Shampoo','shampoo','Cleansing systems tuned for foam, mildness and hair feel.'],
    ['Hair Oil','hair-oil','Light to rich oil blends with botanical positioning.'],
    ['Face Serum','face-serum','Targeted serums built around compatible actives and elegant texture.'],
    ['Face Wash','face-wash','Gel and cream cleansers that clean without leaving skin tight.'],
    ['Body Wash','body-wash','Shower formulas with the viscosity, lather and fragrance you want.'],
    ['Hand Wash','hand-wash','Liquid hand washes balanced for cleansing and skin feel.'],
    ['Aloe Hand Wash','aloe-hand-wash','Botanical-positioned liquid soap with a moisturising profile.'],
    ['Lotion','lotion','Fluid emulsions that spread easily and absorb cleanly.'],
    ['Cream','cream','Face and body creams across light, rich and balm-like textures.'],
    ['Massage Cream','massage-cream','Salon-style creams with long play time and comfortable slip.'],
    ['Moisturizer','moisturizer','Daily hydration systems developed for your target skin type.'],
    ['Sunblock','sunblock','Sun care development; SPF claims require accredited external testing.'],
    ['Kids Sunblock','kids-sunblock','Gentle-positioned sun care; safety and SPF claims require external testing.'],
    ['Skin Care Soap','skin-care-soap','Bar soap concepts for specific skin-care positioning.'],
    ['Cooling Soap','prickly-heat-soap','Refreshing bar formulas for hot-weather comfort.']
  ]);
  add('home','home-care',[
    ['Dishwashing Liquid','dishwash','Grease-cutting liquids with stable viscosity and pleasant fragrance.'],
    ['Multi-Purpose Cleaner','multi-purpose','Ready-to-use spray cleaners for everyday surfaces.'],
    ['Household Cleaners','household','A coordinated range of cleaners for the home.']
  ]);
  add('perfume','perfumes-aerosols',[
    ['Perfumes','perfume','Fine fragrance blends and solvent systems for your desired character.'],
    ['Body Sprays','body-spray','Deodorising body sprays matched to valve and can.'],
    ['Air Fresheners','air-freshener','Room fragrance sprays with even dispersion.'],
    ['Aerosol Formulations','aerosol','Concentrate, propellant and pack compatibility considered together.'],
    ['Roll-On','roll-on','Roll-on formulas with smooth glide and quick dry-down.']
  ]);
  window.JA_PRODUCTS = list;
})();
window.JA_SERVICES = [
  ['flask','New Product Formulation & Development','Your idea turned into a laboratory-ready formula, from brief to approved sample.',['Concept and benchmark discussion','Prototype formulas and lab trials','Refinement against your feedback']],
  ['sliders','Customized Formulation','A formula shaped to your market, price point, texture and ingredient preferences.',['Target profile definition','Ingredient and claim direction','Samples for your approval']],
  ['spark','Existing Formula Improvement','Fix texture, stability, performance or consistency issues in a current product.',['Review of formula and complaints','Root-cause trials','Improved version with change notes']],
  ['search','Reverse Engineering (where feasible)','Benchmark a reference product and develop a comparable formula, within legal limits.',['Sensory and label study','Iterative matching trials','Honest feasibility feedback']],
  ['drop','Texture & Shade Development','Get the feel, finish and colour range right.',['Shade matching and extensions','Texture and finish tuning','Retained reference samples']],
  ['swap','Raw Material Alternatives','Replace costly, delayed or discontinued materials.',['Alternative selection and evaluation','Compatibility trials','Impact on cost and performance']],
  ['coin','Cost Reduction & Formula Optimization','Lower formula cost while protecting the qualities your customers notice.',['Cost break-up review','Optimisation trials','Side-by-side comparison']],
  ['shield','Stability & Compatibility Testing Support','Plan and follow testing so conclusions rest on real results.',['Testing plan','Pack compatibility checks','Observation records and review']],
  ['beaker','Laboratory Trials & Sample Preparation','Hands-on bench work and samples in agreed quantities.',['Trial batches','Sample packing for review','Revision rounds as agreed']],
  ['doc','Technical Documentation & Production Guidance','Clear method and specification notes for your production team.',['Formula and process sheet','QC parameters','Scale-up guidance']]
];
