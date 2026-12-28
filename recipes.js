/* All recipe content lives here. Text is always [English, Dutch].

   INGREDIENTS: key -> { n: [en, nl], a: aisle, cup?: grams in one US cup, by?: "cup" }
     n     "one|many" when the word changes
     alt   other words people type for it
     cup   lets grams and cups of this ingredient be added together
     by    "cup" shows weights as cups in US mode, otherwise as oz and lb
   RECIPES: ing rows are { i: key, q: number or [low, high], u: unit, x: [en, nl] extra note, g: group title }
     units: g ml tsp tbsp cup pc can clove slice handful mug sprig | not scaled: splash pinch few | none: to taste
     a step can have a third part, { min: 20, extra: 5 }: a timer of 20 min that then offers 5 more
     step text: {C180} is an oven temperature, {cm0.5} is a length. Both follow the EU/US button.
     kitchen: ["Mom", "Mama"] shows "From the kitchen of Mom" | tip: a short handwritten tip under the steps
     art: ["sails", "rosemary"] picks its own painting and fruit; without it the category decides (see ART in app.js)
   BASICS: what a kitchen usually has, for the "Always at home" list. on: ticked from the start
   After any change run: python3 tools/release.py */

const INGREDIENTS = {
  pancetta: { n: ["pancetta", "pancetta"], a: "meat" },
  burrata: { n: ["burrata", "burrata"], a: "dairy" },
  greekYogurt: { n: ["Greek yogurt", "Griekse yoghurt"], a: "dairy", cup: 227, by: "cup" },
  basil: { n: ["fresh basil", "verse basilicum"], alt: ["basil", "basilicum"], a: "produce" },
  oregano: { n: ["oregano", "oregano"], a: "spices" },
  oliveOil: { n: ["olive oil", "olijfolie"], a: "pantry", cup: 216 },
  pepper: { n: ["pepper", "peper"], alt: ["black pepper", "zwarte peper"], a: "spices" },
  salt: { n: ["salt", "zout"], a: "spices" },
  seaSalt: { n: ["coarse sea salt", "grof zeezout"], alt: ["sea salt", "zeezout"], a: "spices" },
  pizzaSauce: { n: ["pizza sauce", "pizzasaus"], a: "pantry", cup: 245, by: "cup" },
  artichoke: { n: ["artichoke hearts", "artisjokharten"], a: "pantry" },
  creamCheese: { n: ["cream cheese", "roomkaas"], a: "dairy", cup: 227 },
  mayo: { n: ["mayonnaise", "mayonaise"], a: "pantry", cup: 220, by: "cup" },
  parmesan: { n: ["grated Parmesan", "geraspte Parmezaan"], alt: ["Parmesan", "Parmezaan"], a: "dairy", cup: 100, by: "cup" },
  garlic: { n: ["garlic", "look"], alt: ["knoflook"], a: "produce" },
  lemon: { n: ["lemon|lemons", "citroen|citroenen"], a: "produce" },
  chives: { n: ["chives", "bieslook"], a: "produce" },
  zucchini: { n: ["zucchini", "courgette|courgettes"], a: "produce" },
  broccolini: { n: ["broccolini", "broccolini"], a: "produce" },
  stracciatella: { n: ["stracciatella di burrata", "stracciatella di burrata"], alt: ["stracciatella"], a: "dairy", cup: 240 },
  ciderVinegar: { n: ["apple cider vinegar", "appelciderazijn"], a: "pantry", cup: 240 },
  honey: { n: ["honey", "honing"], a: "pantry", cup: 336, by: "cup" },
  mustard: { n: ["mustard", "mosterd"], a: "pantry", cup: 240, by: "cup" },
  dill: { n: ["dill", "dille"], a: "spices" },
  tarragon: { n: ["tarragon", "dragon"], a: "spices" },
  mint: { n: ["fresh mint", "verse munt"], alt: ["mint", "munt"], a: "produce" },
  peach: { n: ["peach|peaches", "perzik|perziken"], a: "produce" },
  thyme: { n: ["fresh thyme", "verse tijm"], alt: ["thyme", "tijm"], a: "produce" },
  rusticBread: { n: ["rustic bread", "rustiek brood"], a: "bakery" },
  butter: { n: ["butter", "boter"], alt: ["unsalted butter", "ongezouten boter"], a: "dairy", cup: 227, by: "cup" },
  powderedSugar: { n: ["powdered sugar", "bloemsuiker"], a: "pantry", cup: 120, by: "cup" },
  vanilla: { n: ["vanilla extract", "vanille-extract"], a: "pantry", cup: 208 },
  petitBeurre: { n: ["petit-beurre biscuits", "petit-beurrekoekjes"], alt: ["petit-beurre"], a: "pantry" },
  coffee: { n: ["strong coffee", "sterke koffie"], alt: ["coffee", "koffie"], a: "drinks" },
  speculoos: { n: ["speculoos cookies", "speculoos"], alt: ["speculaas"], a: "pantry" },
  chocShavings: { n: ["chocolate shavings", "chocoladeschilfers"], a: "pantry" },
  flour: { n: ["flour", "bloem"], a: "pantry", cup: 120, by: "cup" },
  bakingPowder: { n: ["baking powder", "bakpoeder"], a: "pantry", cup: 192 },
  darkChocolate: { n: ["dark chocolate", "pure chocolade"], a: "pantry", cup: 170 },
  egg: { n: ["egg|eggs", "ei|eieren"], a: "dairy" },
  brownSugar: { n: ["light brown sugar", "lichtbruine suiker"], alt: ["brown sugar", "bruine suiker"], a: "pantry", cup: 213, by: "cup" },
  sugar: { n: ["sugar", "suiker"], a: "pantry", cup: 200, by: "cup" },
  sunflowerOil: { n: ["sunflower oil", "zonnebloemolie"], a: "pantry", cup: 218 },
  vinegar: { n: ["vinegar", "azijn"], a: "pantry", cup: 240 },
  soySauce: { n: ["soy sauce", "sojasaus"], a: "spices", cup: 255 },
  ketchup: { n: ["ketchup", "ketchup"], a: "spices", cup: 270 },
  paprika: { n: ["paprika powder", "paprikapoeder"], alt: ["paprika"], a: "spices" },
  cinnamon: { n: ["cinnamon", "kaneel"], a: "spices" },
  rice: { n: ["rice", "rijst"], a: "pantry", cup: 190, by: "cup" },
  pasta: { n: ["pasta", "pasta"], a: "pantry" },
  stock: { n: ["stock cube|stock cubes", "bouillonblokje|bouillonblokjes"], a: "pantry" },
  onion: { n: ["onion|onions", "ajuin|ajuinen"], alt: ["ui", "uien"], a: "produce" },
  milk: { n: ["milk", "melk"], alt: ["semi-skimmed milk", "halfvolle melk"], a: "dairy", cup: 245 }
};

const BASICS = [
  { g: ["Spices", "Kruiden"], i: ["salt", "pepper", "seaSalt", "oregano", "paprika", "cinnamon"] },
  { g: ["Oils and sauces", "Olie en sauzen"], i: ["oliveOil", "sunflowerOil", "vinegar", "mustard", "soySauce", "ketchup", "mayo"] },
  { g: ["Baking", "Bakken"], i: ["flour", "sugar", "powderedSugar", "brownSugar", "bakingPowder", "vanilla"] },
  { g: ["Cupboard", "Kast"], i: ["rice", "pasta", "stock", "honey", "coffee", "onion", "garlic"] },
  { g: ["Fridge", "Koelkast"], i: ["butter", "egg", "milk"] }
];
const BASICS_ON = ["salt", "pepper", "seaSalt", "oregano", "oliveOil", "sunflowerOil", "vinegar", "mustard", "flour", "sugar", "rice", "pasta", "stock"];

const RECIPES = [
  {
    id: "burrata-dip", tip: ["Messier = prettier!", "Hoe slordiger, hoe mooier!"], cat: "starters", cuisine: "italian", main: "cheese",
    name: ["Burrata dip", "Burratadip"],
    serves: 4, act: 15, src: ["Recipe book", "Receptenboek"],
    ing: [
      { i: "pancetta", q: 125, u: "g", x: ["diced", "in blokjes"] },
      { i: "burrata", q: 1, u: "pc" },
      { i: "greekYogurt", q: 100, u: "g" },
      { i: "basil", q: 1, u: "handful", x: ["chopped", "fijngehakt"] },
      { i: "oregano", q: 2, u: "tsp" },
      { i: "pizzaSauce", q: 100, u: "g" },
      { i: "oliveOil", u: "splash" },
      { i: "pepper" }, { i: "seaSalt" }
    ],
    steps: [
      ["Fry the pancetta in a dry pan over medium-high heat until crispy. Drain on paper towel.", "Bak de pancetta krokant in een droge pan op middelhoog vuur. Laat uitlekken op keukenpapier."],
      ["Tear the burrata into pieces. Stir in the yogurt, half the basil, the oregano, a splash of olive oil, pepper and salt until smooth.", "Scheur de burrata in stukken. Roer er de yoghurt, de helft van de basilicum, de oregano, een scheutje olijfolie, peper en zout door tot alles glad is."],
      ["Spoon into a bowl and drop loose dollops of pizza sauce on top (messier = prettier).", "Schep in een kom en leg er losse toefjes pizzasaus op (hoe slordiger, hoe mooier)."],
      ["Finish with the pancetta, the rest of the basil, a drizzle of olive oil and coarse salt.", "Werk af met de pancetta, de rest van de basilicum, wat olijfolie en grof zout."]
    ],
    serve: ["Crusty bread, focaccia or naan", "Knapperig brood, focaccia of naan"]
  },
  {
    id: "artichoke-dip", art: ["sea", "olivebranch"], tip: ["Serve it while it's warm!", "Lekker warm opdienen!"], cat: "starters", cuisine: "american", main: "veggie",
    name: ["Artichoke dip", "Artisjokdip"],
    serves: 4, servesTo: 6, act: 40, src: ["Recipe book", "Receptenboek"],
    ing: [
      { i: "artichoke", q: 1, u: "can" },
      { i: "creamCheese", q: 100, u: "g" },
      { i: "mayo", q: 100, u: "g" },
      { i: "parmesan", q: 100, u: "g" },
      { i: "garlic", q: 1, u: "clove", x: ["finely chopped", "fijngesnipperd"] },
      { i: "lemon", u: "splash", x: ["juice", "sap"] },
      { i: "chives", q: 1, u: "handful", x: ["chopped", "fijngeknipt"] },
      { i: "pepper" }, { i: "salt" }
    ],
    steps: [
      ["Preheat the oven to {C180}. Drain the artichokes well and chop them coarsely.", "Verwarm de oven voor op {C180}. Laat de artisjokken goed uitlekken en hak ze grof."],
      ["Mix the cream cheese, mayonnaise and Parmesan. Add the garlic, lemon juice, pepper and salt and stir until creamy.", "Meng de roomkaas, mayonaise en Parmezaan. Voeg de look, het citroensap, peper en zout toe en roer romig."],
      ["Fold in the artichokes and chives.", "Spatel de artisjokken en bieslook eronder."],
      ["Spread in an oven dish and bake for 20 to 25 min at {C180}, until golden and bubbling.", "Verdeel in een ovenschaal en bak 20 tot 25 min op {C180}, tot de dip goudbruin is en borrelt.", { min: 20, extra: 5 }]
    ],
    serve: ["Bread, crackers or veggie sticks, while it's warm", "Brood, crackers of groentesticks, lekker warm"]
  },
  {
    id: "zucchini-broccolini-salad", tip: ["Extra splash of oil for grilling", "Extra scheutje olie om te grillen"], cat: "salads", cuisine: "italian", main: "veggie",
    name: ["Grilled zucchini and broccolini salad", "Salade van gegrilde courgette en broccolini"],
    serves: 4, act: 45, src: ["Recipe book", "Receptenboek"],
    ing: [
      { g: ["Salad", "Salade"] },
      { i: "zucchini", q: 1, u: "pc" },
      { i: "broccolini", q: 200, u: "g" },
      { i: "stracciatella", q: 150, u: "g" },
      { i: "pepper" }, { i: "salt" },
      { g: ["Dressing", "Dressing"] },
      { i: "oliveOil", q: 20, u: "ml", x: ["plus a splash for grilling", "plus een scheutje om te grillen"] },
      { i: "ciderVinegar", u: "splash" },
      { i: "lemon", q: 0.5, u: "pc", x: ["juice", "sap"] },
      { i: "honey", q: 10, u: "g" },
      { i: "mustard", q: 15, u: "g" },
      { i: "dill", q: 1, u: "tsp" },
      { i: "tarragon", q: 1, u: "tsp" },
      { i: "mint", q: 1, u: "handful", x: ["chopped", "fijngehakt"] }
    ],
    steps: [
      ["Slice the zucchini into rounds. Grill them with the broccolini in a (grill) pan with a splash of olive oil.", "Snijd de courgette in schijfjes. Gril ze samen met de broccolini in een (grill)pan met een scheutje olijfolie."],
      ["Mix all the dressing ingredients in a small bowl.", "Meng alle ingrediënten voor de dressing in een kommetje."],
      ["Arrange the veggies on a large plate and spoon the stracciatella over them.", "Schik de groenten op een groot bord en schep de stracciatella erover."],
      ["Season with pepper and salt and drizzle with the dressing.", "Kruid met peper en zout en besprenkel met de dressing."]
    ]
  },
  {
    id: "peach-stracciatella-toast", tip: ["Peaches: ripe but firm", "Perziken: rijp maar stevig"], cat: "breakfast", cuisine: "italian", main: "fruit",
    name: ["Peach and stracciatella toast", "Toast met perzik en stracciatella"],
    serves: 4, act: 20, src: ["Recipe book", "Receptenboek"],
    ing: [
      { i: "peach", q: 4, u: "pc", x: ["ripe but firm", "rijp maar stevig"] },
      { i: "oliveOil", q: 2, u: "tbsp" },
      { i: "honey", q: [1, 2], u: "tbsp" },
      { i: "thyme", u: "few" },
      { i: "rusticBread", q: 4, u: "slice", x: ["sourdough or ciabatta", "zuurdesem of ciabatta"] },
      { i: "stracciatella", q: 200, u: "g" },
      { i: "pepper" }, { i: "seaSalt" }
    ],
    steps: [
      ["Pit the peaches and cut them into wedges of about {cm0.5} thick.", "Ontpit de perziken en snijd ze in partjes van ongeveer {cm0.5} dik."],
      ["Heat the olive oil in a (grill) pan over medium-high heat. Grill the wedges a few minutes per side until golden.", "Verhit de olijfolie in een (grill)pan op middelhoog vuur. Gril de partjes een paar minuten per kant goudbruin."],
      ["Add the honey and thyme, let it caramelize briefly and take the pan off the heat.", "Voeg de honing en tijm toe, laat kort karamelliseren en haal de pan van het vuur."],
      ["Toast the bread until golden and crispy.", "Rooster het brood goudbruin en krokant."],
      ["Spread with a big spoon of stracciatella and top with the warm peaches. Finish with thyme, honey, sea salt and black pepper.", "Besmeer met een flinke lepel stracciatella en leg de warme perziken erop. Werk af met tijm, honing, zeezout en zwarte peper."]
    ]
  },
  {
    id: "petit-beurre-cake", tip: ["Dab of cream under the first layer, then it won't slide", "Beetje crème onder de eerste laag, dan schuift hij niet"], cat: "desserts", cuisine: "belgian", main: "biscuits",
    name: ["Petit-beurre cake", "Petit-beurretaart"],
    serves: 10, act: 40, actFrom: 30, wait: 30, src: ["Recipe book", "Receptenboek"],
    ing: [
      { i: "butter", q: 300, u: "g", x: ["soft", "zacht"] },
      { i: "powderedSugar", q: 400, u: "g" },
      { i: "creamCheese", q: 150, u: "g" },
      { i: "salt", u: "pinch" },
      { i: "vanilla", q: 1, u: "tsp" },
      { i: "petitBeurre", q: 400, u: "g" },
      { i: "coffee", q: 2, u: "mug", x: ["cooled", "afgekoeld"] },
      { i: "speculoos", q: 250, u: "g" },
      { i: "chocShavings" }
    ],
    steps: [
      ["Beat the butter, powdered sugar, cream cheese, salt and vanilla for at least 10 min, until firm and fluffy.", "Klop de boter, bloemsuiker, roomkaas, zout en vanille minstens 10 min, tot een stevige en luchtige crème.", { min: 10, extra: 2 }],
      ["Put a little buttercream in the middle of a serving plate, so the cake doesn't slide.", "Doe een beetje botercrème in het midden van een taartbord, zodat de taart niet schuift."],
      ["Dip the petit-beurre briefly in the coffee and lay a first layer. Spread with buttercream and add the next layer.", "Dip de petit-beurre kort in de koffie en leg een eerste laag. Bestrijk met botercrème en leg de volgende laag."],
      ["Keep going, with a layer of speculoos after every two layers of petit-beurre.", "Ga zo verder, met een laag speculoos na elke twee lagen petit-beurre."],
      ["Finish with buttercream and lots of chocolate shavings. Leave in the fridge for 30 min.", "Eindig met botercrème en veel chocoladeschilfers. Zet 30 min in de koelkast.", { min: 30, extra: 10 }]
    ]
  },
  {
    id: "brownie-cookies", art: ["sea", "s3"], tip: ["Mix only briefly!", "Maar kort mengen!"], cat: "desserts", cuisine: "american", main: "chocolate",
    name: ["Brownie cookies", "Browniekoekjes"],
    serves: 12, servesTo: 15, per: "cookies", act: 45, wait: 60, src: ["Recipe book", "Receptenboek"],
    ing: [
      { i: "flour", q: 120, u: "g" },
      { i: "bakingPowder", q: 1, u: "tsp" },
      { i: "salt", u: "pinch" },
      { i: "butter", q: 40, u: "g" },
      { i: "darkChocolate", q: 400, u: "g", x: ["in pieces", "in stukjes"] },
      { i: "egg", q: 4, u: "pc" },
      { i: "brownSugar", q: 270, u: "g" },
      { i: "seaSalt" }
    ],
    steps: [
      ["Mix the flour, baking powder and salt.", "Meng de bloem, het bakpoeder en het zout."],
      ["Melt the butter and chocolate over a pan of hot water (or carefully in the microwave). Let it cool a little.", "Smelt de boter en chocolade au bain-marie (of voorzichtig in de microgolfoven). Laat wat afkoelen."],
      ["Whisk the eggs and sugar until pale and foamy. Add the melted chocolate, then the dry ingredients. Mix only briefly, or the cookies turn hard and dry.", "Klop de eieren en suiker bleek en schuimig. Voeg de gesmolten chocolade toe en dan de droge ingrediënten. Meng maar kort, anders worden de koekjes hard en droog."],
      ["Chill the dough for 1 hour.", "Laat het deeg 1 uur opstijven in de koelkast.", { min: 60, extra: 10 }],
      ["Roll small balls, space them out on a lined tray and sprinkle with coarse sea salt. Bake for 15 min in a preheated oven at {C180}.", "Rol kleine balletjes, leg ze met ruimte ertussen op een bakplaat met bakpapier en bestrooi met grof zeezout. Bak 15 min in een voorverwarmde oven op {C180}.", { min: 15, extra: 2 }]
    ]
  }
];
