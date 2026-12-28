/* All recipe content lives here. Text is always [English, Dutch].

   INGREDIENTS: key -> { n: [en, nl], a: aisle, cup?: grams in one US cup, by?: "cup" }
     n     "one|many" when the word changes
     alt   other words people type for it
     cup   lets grams and cups of this ingredient be added together
     by    "cup" shows weights as cups in US mode, otherwise as oz and lb
   RECIPES: ing rows are { i: key, q: number or [low, high], u: unit, x: [en, nl] extra note, g: group title }
     units: g ml tsp tbsp cup pc can clove slice handful mug sprig shot pack | not scaled: splash pinch few | none: to taste
     a step can have a third part, { min: 20, extra: 5 }: a timer of 20 min that then offers 5 more
     step text: {C180} is an oven temperature, {cm0.5} is a length. Both follow the EU/US button.
     serves with per: "pieces", "rolls"... counts those instead of people | per: "batch" when the note gives no number of people | act can be left out when no time is known
     ask: [[en, nl], ...] what is missing or unclear in the original, shown as "Still to check"
     tap: 1 on an ingredient: never on the grocery list (water)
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
  milk: { n: ["milk", "melk"], alt: ["semi-skimmed milk", "halfvolle melk"], a: "dairy", cup: 245 },
  ladyfingers: { n: ["ladyfingers", "lange vingers"], a: "pantry" },
  mascarpone: { n: ["mascarpone", "mascarpone"], a: "dairy", cup: 227, by: "cup" },
  cognac: { n: ["cognac", "cognac"], a: "drinks" },
  cocoa: { n: ["cocoa powder", "cacaopoeder"], a: "pantry", cup: 85, by: "cup" },
  chocolate: { n: ["chocolate", "chocolade"], a: "pantry" },
  water: { n: ["tap water", "kraantjeswater"], a: "drinks", tap: 1 },
  selfRising: { n: ["self-rising flour", "zelfrijzende bloem"], alt: ["zelfrijzend bakmeel"], a: "pantry", cup: 113, by: "cup" },
  oil: { n: ["oil", "olie"], a: "pantry", cup: 218 },
  gratedCheese: { n: ["grated cheese", "gemalen kaas"], a: "dairy", cup: 113, by: "cup" },
  yeast: { n: ["yeast", "gist"], a: "pantry" },
  evapMilk: { n: ["evaporated milk", "geëvaporeerde melk"], a: "pantry", cup: 252 },
  shortening: { n: ["shortening", "plantaardig bakvet"], a: "pantry", cup: 184, by: "cup" },
  apple: { n: ["apple|apples", "appel|appels"], a: "produce" },
  vanillaSugar: { n: ["vanilla sugar", "vanillesuiker"], a: "pantry" },
  drumstick: { n: ["chicken drumsticks", "kippenbouten"], a: "meat" },
  buttermilk: { n: ["buttermilk", "karnemelk"], a: "dairy", cup: 245 },
  margarine: { n: ["margarine", "margarine"], a: "dairy", cup: 227, by: "cup" },
  banana: { n: ["banana|bananas", "banaan|bananen"], a: "produce" },
  walnuts: { n: ["walnuts", "walnoten"], a: "pantry", cup: 113, by: "cup" },
  riceFlour: { n: ["rice flour", "rijstbloem"], alt: ["tepung beras"], a: "pantry", cup: 142, by: "cup" },
  coconutMilk: { n: ["coconut milk", "kokosmelk"], alt: ["gata"], a: "pantry", cup: 240 },
  cassava: { n: ["cassava", "cassave"], a: "produce" },
  coffeeMilk: { n: ["coffee milk", "koffiemelk"], a: "dairy", cup: 252 },
  condensedMilk: { n: ["condensed milk", "gecondenseerde melk"], a: "pantry", cup: 306 },
  carrot: { n: ["carrot|carrots", "wortel|wortels"], a: "produce" },
  breadcrumbs: { n: ["breadcrumbs", "paneermeel"], a: "pantry" },
  porkMince: { n: ["ground pork", "varkensgehakt"], a: "meat" },
  vealMince: { n: ["ground veal", "kalfsgehakt"], a: "meat" },
  lumpiaWrap: { n: ["lumpia wrappers", "loempiavellen"], a: "frozen" },
  msg: { n: ["MSG", "ve-tsin"], alt: ["vetsin", "vitsin"], a: "spices" }
};

const BASICS = [
  { g: ["Spices", "Kruiden"], i: ["salt", "pepper", "seaSalt", "oregano", "paprika", "cinnamon"] },
  { g: ["Oils and sauces", "Olie en sauzen"], i: ["oliveOil", "sunflowerOil", "vinegar", "mustard", "soySauce", "ketchup", "mayo"] },
  { g: ["Baking", "Bakken"], i: ["flour", "sugar", "powderedSugar", "brownSugar", "bakingPowder", "vanilla"] },
  { g: ["Cupboard", "Kast"], i: ["rice", "pasta", "stock", "honey", "coffee", "onion", "garlic"] },
  { g: ["Fridge", "Koelkast"], i: ["butter", "egg", "milk"] }
];
const BASICS_ON = ["salt", "pepper", "seaSalt", "oregano", "oliveOil", "sunflowerOil", "vinegar", "mustard", "flour", "sugar", "rice", "pasta", "stock"];

/* Mom's handwritten notes. Where they had gaps, JD asked to use traditional recipes. */
const SRC = ["Mom's cookbook, with the gaps filled in from traditional recipes", "Mama's kookboek, aangevuld met traditionele recepten"];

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
  },
  {
    id: "tiramisu", art: ["sails", "s3"], cat: "desserts", cuisine: "italian", main: "cheese",
    name: ["Tiramisu", "Tiramisu"], kitchen: ["Mom", "Mama"],
    serves: 4, act: 30, wait: 480, src: SRC,
    ing: [
      { i: "ladyfingers", q: 100, u: "g", x: ["about 14, enough for a dish of 20 x 15 cm", "ongeveer 14, genoeg voor een schaal van 20 x 15 cm"] },
      { i: "egg", q: 2, u: "pc", x: ["very fresh, split", "heel vers, gesplitst"] },
      { i: "sugar", q: [2, 3], u: "tbsp" },
      { i: "mascarpone", q: 200, u: "g" },
      { i: "coffee", q: 100, u: "ml", x: ["cooled", "afgekoeld"] },
      { i: "cognac", q: 1, u: "shot" },
      { i: "cocoa", x: ["for dusting", "om te bestuiven"] },
      { i: "chocolate", q: 20, u: "g", x: ["finely chopped", "fijngehakt"] }
    ],
    steps: [
      ["Beat the egg yolks with the sugar until pale and thick. Stir in the mascarpone until smooth.", "Klop de eierdooiers met de suiker bleek en dik. Roer er de mascarpone door tot alles glad is."],
      ["Beat the egg whites to stiff snow and fold them in carefully.", "Klop de eiwitten tot stevige sneeuw en spatel ze er voorzichtig door."],
      ["Mix the coffee and cognac. Dip the ladyfingers in it for a few seconds per side, so they are moist but don't fall apart.", "Meng de koffie en cognac. Dip de lange vingers er enkele seconden per kant in, zodat ze vochtig zijn maar niet uit elkaar vallen."],
      ["Lay half of the ladyfingers in the dish. Spread with half of the cream and sprinkle with half of the chocolate. Repeat. In a bigger dish, use as many ladyfingers as you need to cover the bottom twice.", "Leg de helft van de lange vingers in de schaal. Bestrijk met de helft van de crème en bestrooi met de helft van de chocolade. Herhaal. Gebruik in een grotere schaal zoveel lange vingers als nodig om de bodem twee keer te bedekken."],
      ["Cover and chill for at least 8 hours, ideally overnight. Dust with cocoa just before serving.", "Dek af en laat minstens 8 uur opstijven in de koelkast, liefst een nacht. Bestuif vlak voor het serveren met cacao."]
    ]
  },
  {
    id: "chocolate-mousse", art: ["amalfi", "s3"], cat: "desserts", cuisine: "other", main: "chocolate",
    name: ["Chocolate mousse", "Chocolademousse"], kitchen: ["Mom", "Mama"],
    serves: 6, act: 25, wait: 360, src: SRC,
    ing: [
      { i: "darkChocolate", q: 200, u: "g" },
      { i: "butter", q: 50, u: "g" },
      { i: "water", q: 2, u: "tbsp" },
      { i: "egg", q: 4, u: "pc", x: ["very fresh, split", "heel vers, gesplitst"] },
      { i: "sugar", q: 100, u: "g" }
    ],
    steps: [
      ["Break the chocolate into small pieces. Put it in a saucepan with the butter and 2 tablespoons of water. Melt over low heat, stirring with a wooden spoon.", "Breek de chocolade in kleine stukjes. Doe ze in een kookpan met de boter en 2 eetlepels water. Laat smelten op een laag vuur en roer met een houten lepel."],
      ["Take it off the heat once it has melted. Stir in the egg yolks with a fork or the wooden spoon.", "Haal van het vuur als alles gesmolten is. Roer de eierdooiers erdoor met een vork of de houten lepel."],
      ["Add the sugar right away and mix very well, off the heat, until the sugar melts.", "Voeg meteen de suiker toe en meng heel goed, van het vuur, tot de suiker smelt."],
      ["Beat the egg whites to snow. Fold half of it into the chocolate very carefully, then the other half in the same way.", "Klop de eiwitten tot sneeuw. Spatel de helft heel voorzichtig door de chocolade en daarna de andere helft op dezelfde manier."],
      ["Chill in the fridge, ideally overnight, but at least 6 hours.", "Laat opstijven in de koelkast, liefst een nacht, maar minstens 6 uur."]
    ]
  },
  {
    id: "torta-cake", art: ["sea", "s3"], cat: "desserts", cuisine: "filipino", main: "egg",
    name: ["Torta cake", "Tortacake"], kitchen: ["Mom", "Mama"],
    serves: 12, per: "pieces", act: 50, src: SRC,
    ing: [
      { i: "egg", q: 6, u: "pc", x: ["only the yolks", "enkel de dooiers"] },
      { i: "sugar", q: 1.5, u: "cup", x: ["white", "wit"] },
      { i: "oil", q: 120, u: "ml" },
      { i: "milk", q: 240, u: "ml" },
      { i: "selfRising", q: 2, u: "cup" },
      { i: "vanilla", q: 1, u: "tsp" },
      { g: ["On top, optional and to taste", "Bovenop, optioneel en naar smaak"] },
      { i: "butter" },
      { i: "gratedCheese" },
      { i: "sugar" }
    ],
    steps: [
      ["Preheat the oven to {C175}. Grease 12 small cake molds or a large muffin tin.", "Verwarm de oven voor op {C175}. Vet 12 kleine cakevormpjes of een grote muffinvorm in."],
      ["Beat the egg yolks and sugar until the mixture is lemon colored.", "Klop de eierdooiers en suiker tot het mengsel citroengeel is."],
      ["Add the oil, then the milk, and keep beating.", "Voeg de olie toe en dan de melk, en blijf kloppen."],
      ["Add the flour and vanilla. Fill the molds about three quarters full.", "Voeg de bloem en vanille toe. Vul de vormpjes voor ongeveer driekwart."],
      ["Bake for 25 to 30 min, until golden brown. Bigger molds need 5 to 8 min more.", "Bak 25 tot 30 min, tot ze goudbruin zijn. Grotere vormen hebben 5 tot 8 min langer nodig.", { min: 25, extra: 5 }],
      ["Let them cool a little. If you like, brush with butter and sprinkle with sugar or grated cheese.", "Laat een beetje afkoelen. Bestrijk als je wil met boter en bestrooi met suiker of gemalen kaas."]
    ]
  },
  {
    id: "pan-de-sal", art: ["beach", "olivebranch"], cat: "breakfast", cuisine: "filipino", main: "other",
    name: ["Pan de sal", "Pan de sal"], kitchen: ["Mom", "Mama"],
    serves: 30, per: "rolls", act: 70, wait: 150, src: SRC,
    ing: [
      { i: "evapMilk", q: 400, u: "ml", x: ["warm", "warm"] },
      { i: "yeast", q: 2, u: "pack", x: ["dry, 7 g each", "droog, 7 g per zakje"] },
      { i: "sugar", q: 0.75, u: "cup" },
      { i: "egg", q: 4, u: "pc", x: ["beaten", "losgeklopt"] },
      { i: "shortening", q: 0.5, u: "cup", x: ["soft", "zacht"] },
      { i: "salt", q: 1, u: "tsp" },
      { i: "flour", q: 5.5, u: "cup", x: ["plus extra for kneading", "plus extra om te kneden"] },
      { i: "breadcrumbs", x: ["optional, for rolling", "optioneel, om in te rollen"] }
    ],
    steps: [
      ["Stir the yeast and sugar into the warm milk. Leave for about 10 min, until it foams.", "Roer de gist en suiker door de warme melk. Laat ongeveer 10 min staan, tot het schuimt.", { min: 10, extra: 5 }],
      ["Add the eggs, shortening, salt and about half of the flour and mix. Add the rest of the flour bit by bit.", "Voeg de eieren, het bakvet, het zout en ongeveer de helft van de bloem toe en meng. Voeg beetje bij beetje de rest van de bloem toe."],
      ["Knead for about 10 min, until smooth and elastic.", "Kneed ongeveer 10 min, tot het deeg glad en elastisch is.", { min: 10, extra: 2 }],
      ["Put in a lightly oiled bowl, cover and let it rise for 1 to 1½ hours, until doubled.", "Leg in een licht geoliede kom, dek af en laat 1 tot 1½ uur rijzen, tot het deeg verdubbeld is.", { min: 60, extra: 15 }],
      ["Divide into about 30 pieces and shape into balls. Roll them in breadcrumbs if you like. Lay them on a baking sheet with space between them.", "Verdeel in ongeveer 30 stukken en rol er balletjes van. Rol ze als je wil door paneermeel. Leg ze met ruimte ertussen op een bakplaat."],
      ["Cover and let them rise again for 1 to 1½ hours, until doubled.", "Dek af en laat nog eens 1 tot 1½ uur rijzen, tot ze verdubbeld zijn.", { min: 60, extra: 15 }],
      ["Start the oven at {C120} and go up gradually to {C165}. Bake for about 25 min in total, until golden brown.", "Begin met de oven op {C120} en verhoog geleidelijk naar {C165}. Bak in totaal ongeveer 25 min, tot ze goudbruin zijn.", { min: 25, extra: 5 }]
    ]
  },
  {
    id: "french-apple-cake", art: ["tower", "s1"], cat: "desserts", cuisine: "french", main: "fruit",
    name: ["French apple cake", "Franse appelcake"], kitchen: ["Mom", "Mama"],
    serves: 8, act: 70, src: SRC,
    ing: [
      { i: "selfRising", q: 200, u: "g" },
      { i: "sugar", q: 200, u: "g", x: ["white, plus extra for on top", "wit, plus extra voor erop"] },
      { i: "butter", q: 200, u: "g", x: ["melted, plus extra for the pan", "gesmolten, plus extra voor de vorm"] },
      { i: "egg", q: 3, u: "pc", x: ["beaten", "losgeklopt"] },
      { i: "apple", q: 2, u: "pc", x: ["big, Reinette", "grote, Reinette"] }
    ],
    steps: [
      ["Preheat the oven to {C180}. Butter the sides and bottom of a cake pan and dust them with a little self-rising flour.", "Verwarm de oven voor op {C180}. Vet de zijkanten en bodem van een cakevorm in met boter en bestuif met een beetje zelfrijzende bloem."],
      ["Put the flour, sugar, melted butter and beaten eggs together and mix well with a mixer. Pour into the pan.", "Doe de bloem, suiker, gesmolten boter en losgeklopte eieren bij elkaar en meng goed met de mixer. Giet in de vorm."],
      ["Cut the apples into small pieces and spread them all over the batter. Sprinkle with extra sugar.", "Snijd de appels in kleine stukjes en verdeel ze over het beslag. Bestrooi met extra suiker."],
      ["Bake for around 50 min at {C180}.", "Bak ongeveer 50 min op {C180}.", { min: 50, extra: 5 }]
    ]
  },
  {
    id: "classic-pancakes", art: ["beach", "s2"], cat: "breakfast", cuisine: "other", main: "other",
    name: ["Classic pancakes", "Klassieke pannenkoeken"], kitchen: ["Mom", "Mama"],
    serves: 25, per: "pancakes", act: 60, src: SRC,
    ing: [
      { i: "selfRising", q: 500, u: "g" },
      { i: "vanillaSugar", q: 2, u: "pack" },
      { i: "milk", q: 500, u: "ml" },
      { i: "egg", q: 2, u: "pc", x: ["split", "gesplitst"] },
      { i: "water", q: 500, u: "ml" },
      { i: "butter", q: 150, u: "g", x: ["melted, plus a little for the pan", "gesmolten, plus een beetje voor de pan"] }
    ],
    steps: [
      ["Put the flour and vanilla sugar in a big bowl. Add the milk and stir.", "Doe de bloem en vanillesuiker in een grote kom. Voeg de melk toe en roer."],
      ["Add the egg yolks and the water and keep stirring.", "Voeg de eierdooiers en het water toe en blijf roeren."],
      ["Stir in the melted butter.", "Roer de gesmolten boter erdoor."],
      ["Beat the egg whites to snow and fold them in last.", "Klop de eiwitten tot sneeuw en spatel ze er als laatste door."],
      ["Heat a pan with a little butter. Bake the pancakes one by one, until golden on both sides.", "Verhit een pan met een beetje boter. Bak de pannenkoeken een voor een, tot ze aan beide kanten goudbruin zijn."]
    ]
  },
  {
    id: "brussels-waffles", art: ["sea", "s1"], cat: "breakfast", cuisine: "belgian", main: "other",
    name: ["Classic Brussels waffles", "Klassieke Brusselse wafels"], kitchen: ["Mom", "Mama"],
    serves: 12, per: "waffles", act: 75, src: SRC,
    ing: [
      { i: "selfRising", q: 500, u: "g" },
      { i: "vanillaSugar", q: 1, u: "pack" },
      { i: "water", q: 750, u: "ml" },
      { i: "egg", q: [3, 4], u: "pc", x: ["split: 3 big or 4 small ones", "gesplitst: 3 grote of 4 kleine"] },
      { i: "butter", q: 150, u: "g", x: ["melted", "gesmolten"] }
    ],
    steps: [
      ["Mix the flour and vanilla sugar in a big bowl with half of the water, stirring.", "Meng de bloem en vanillesuiker in een grote kom met de helft van het water en roer."],
      ["Add the egg yolks and the rest of the water, and keep stirring.", "Voeg de eierdooiers en de rest van het water toe en blijf roeren."],
      ["Add the melted butter and the egg whites, beaten to snow.", "Voeg de gesmolten boter en de eiwitten toe, tot sneeuw geklopt."],
      ["Heat the waffle iron well and bake the waffles until golden brown and crisp. The time and heat depend on your waffle iron: start with about 5 min per waffle on a high setting, and adjust after the first one.", "Laat het wafelijzer goed heet worden en bak de wafels goudbruin en krokant. De tijd en warmte hangen af van je wafelijzer: begin met ongeveer 5 min per wafel op een hoge stand en pas aan na de eerste.", { min: 5, extra: 1 }]
    ]
  },
  {
    id: "sunburst-chicken", art: ["sails", "s2"], cat: "mains", cuisine: "filipino", main: "chicken",
    name: ["Sunburst chicken", "Sunburst chicken"], kitchen: ["Mom", "Mama"],
    serves: 4, act: 60, wait: 480, src: SRC,
    ing: [
      { i: "drumstick", q: 12, u: "pc", x: ["about 1.4 kg", "ongeveer 1,4 kg"] },
      { i: "salt", q: 1, u: "tsp" },
      { i: "pepper", q: 0.5, u: "tsp" },
      { i: "vinegar", q: 60, u: "ml" },
      { i: "lemon", q: 1, u: "pc", x: ["juice", "sap"] },
      { i: "egg", q: [1, 2], u: "pc" },
      { i: "flour", q: 1, u: "cup" },
      { i: "oil", x: ["for frying", "om te frituren"] }
    ],
    steps: [
      ["Mix the salt, pepper, vinegar and lemon juice. Marinate the drumsticks in it overnight in the fridge.", "Meng het zout, de peper, de azijn en het citroensap. Marineer de kippenbouten hierin een nacht in de koelkast."],
      ["Drain off the marinade. Beat the egg and spread it over the chicken, or mix it in.", "Giet de marinade af. Klop het ei los en bestrijk de kip ermee, of meng het eronder."],
      ["Heat a layer of oil of about {cm5} in a deep pan to {C175}.", "Verhit een laag olie van ongeveer {cm5} in een diepe pan tot {C175}."],
      ["Coat the drumsticks one by one with a little flour and fry them in batches until crispy, about 15 min. They are done at 74°C (165°F) in the thickest part.", "Haal de kippenbouten een voor een door een beetje bloem en frituur ze in porties krokant, ongeveer 15 min. Ze zijn gaar bij 74°C (165°F) in het dikste deel.", { min: 15, extra: 3 }]
    ]
  },
  {
    id: "banana-cake", art: ["beach", "s2"], cat: "desserts", cuisine: "other", main: "fruit",
    name: ["Banana cake", "Bananencake"], kitchen: ["Mom", "Mama"],
    serves: 12, act: 65, src: SRC,
    ing: [
      { i: "margarine", q: 0.6667, u: "cup", x: ["soft, or oil", "zacht, of olie"] },
      { i: "sugar", q: 1.5, u: "cup" },
      { i: "egg", q: 3, u: "pc" },
      { i: "banana", q: 2, u: "pc", x: ["ripe, mashed", "rijp, geplet"] },
      { i: "selfRising", q: 2.5, u: "cup" },
      { i: "buttermilk", q: 160, u: "ml" },
      { i: "walnuts", q: 1.25, u: "cup", x: ["chopped", "gehakt"] }
    ],
    steps: [
      ["Preheat the oven to {C175}. Grease a baking pan of about 33 x 23 cm.", "Verwarm de oven voor op {C175}. Vet een bakvorm van ongeveer 33 x 23 cm in."],
      ["Beat the margarine and sugar until light and fluffy. Beat in the eggs one at a time.", "Klop de margarine en suiker licht en luchtig. Klop de eieren er een voor een door."],
      ["Add the flour and buttermilk in turns and mix until just combined.", "Voeg om de beurt bloem en karnemelk toe en meng tot alles net gemengd is."],
      ["Fold in the mashed bananas and the walnuts. Spread in the pan.", "Spatel de geplette bananen en de walnoten erdoor. Verdeel in de vorm."],
      ["Bake for 45 min at {C175}, until a skewer comes out clean.", "Bak 45 min op {C175}, tot een prikker er schoon uitkomt.", { min: 45, extra: 5 }]
    ]
  },
  {
    id: "puto", art: ["sails", "olivebranch"], cat: "desserts", cuisine: "filipino", main: "rice",
    name: ["Puto (Filipino rice cake)", "Puto (Filipijnse rijstcake)"], kitchen: ["Mom", "Mama"],
    serves: 36, per: "pieces", act: 60, wait: 20, src: SRC,
    ing: [
      { i: "riceFlour", q: 1, u: "cup", x: ["tepung beras", "tepung beras"] },
      { i: "flour", q: 3, u: "cup" },
      { i: "bakingPowder", q: 2, u: "tbsp" },
      { i: "sugar", q: 1, u: "cup", x: ["white", "wit"] },
      { i: "vanillaSugar", q: 2, u: "pack" },
      { i: "egg", q: 2, u: "pc", x: ["beaten", "losgeklopt"] },
      { i: "coconutMilk", q: 2, u: "can", x: ["400 ml each", "van 400 ml"] },
      { i: "butter", x: ["for the molds", "voor de vormpjes"] }
    ],
    steps: [
      ["Whisk the rice flour, flour, baking powder, sugar and vanilla sugar together.", "Meng de rijstbloem, bloem, het bakpoeder, de suiker en vanillesuiker met een garde."],
      ["Add the eggs and coconut milk and stir until smooth. Let the batter rest for 20 min.", "Voeg de eieren en kokosmelk toe en roer glad. Laat het beslag 20 min rusten.", { min: 20, extra: 5 }],
      ["Bring water to a boil in a steamer. Wrap the lid in a cloth, so no water drips on the puto.", "Breng water aan de kook in een stoompan. Wikkel een doek om het deksel, zodat er geen water op de puto druppelt."],
      ["Grease small molds, stir the batter and fill them about three quarters full.", "Vet kleine vormpjes in, roer het beslag om en vul ze voor ongeveer driekwart."],
      ["Steam for about 15 min per batch, until a toothpick comes out clean. Let them cool a little before you take them out.", "Stoom ongeveer 15 min per lading, tot een tandenstoker er schoon uitkomt. Laat ze wat afkoelen voor je ze uit de vormpjes haalt.", { min: 15, extra: 3 }]
    ]
  },
  {
    id: "cassava-cake", art: ["tower", "s3"], cat: "desserts", cuisine: "filipino", main: "other",
    name: ["Cassava cake", "Cassavecake"], kitchen: ["Mom", "Mama"],
    serves: 12, act: 80, src: SRC,
    ing: [
      { i: "cassava", q: 1000, u: "g", x: ["peeled and grated, or frozen grated", "geschild en geraspt, of geraspt uit de diepvries"] },
      { i: "egg", q: 3, u: "pc" },
      { i: "coconutMilk", q: 720, u: "ml" },
      { i: "coffeeMilk", q: 240, u: "ml", x: ["or evaporated milk", "of geëvaporeerde melk"] },
      { i: "butter", q: 0.25, u: "cup", x: ["melted, or margarine", "gesmolten, of margarine"] },
      { g: ["Topping, optional and to taste", "Topping, optioneel en naar smaak"] },
      { i: "condensedMilk" },
      { i: "coconutMilk" },
      { i: "flour" },
      { i: "egg" }
    ],
    steps: [
      ["Preheat the oven to {C175}. Grease an oven dish of about 33 x 23 cm.", "Verwarm de oven voor op {C175}. Vet een ovenschaal van ongeveer 33 x 23 cm in."],
      ["Mix the cassava, eggs, coconut milk, coffee milk and melted butter well. Pour into the dish.", "Meng de cassave, eieren, kokosmelk, koffiemelk en gesmolten boter goed. Giet in de schaal."],
      ["Bake for 1 hour at {C175}, until firm in the middle. Let it cool down.", "Bak 1 uur op {C175}, tot het midden stevig is. Laat afkoelen.", { min: 60, extra: 5 }],
      ["Optional topping: stir the flour into the condensed milk and coconut milk in a saucepan. Cook over low heat for 10 to 15 min, stirring all the time, until thick. Stir in the beaten egg and let it cook 1 or 2 min more.", "Optionele topping: roer de bloem door de gecondenseerde melk en kokosmelk in een steelpan. Laat 10 tot 15 min indikken op een laag vuur en blijf roeren. Roer het losgeklopte ei erdoor en laat nog 1 of 2 min garen."],
      ["Spread the topping over the cooled cake.", "Verdeel de topping over de afgekoelde cake."]
    ],
    ask: [
      ["Sugar: Mom crossed out 2 cups, so there is none in the cake. Traditional recipes do use it. Leave it out, or add some?", "Suiker: mama heeft 2 cups doorstreept, dus er zit er geen in de cake. Traditionele recepten gebruiken het wel. Weglaten, of toch wat toevoegen?"]
    ]
  },
  {
    id: "lumpia", art: ["sea", "rosemary"], cat: "starters", cuisine: "filipino", main: "pork",
    name: ["Lumpia", "Loempia"], kitchen: ["Mom", "Mama"],
    serves: 50, per: "pieces", act: 90, src: SRC,
    ing: [
      { i: "porkMince", q: 500, u: "g" },
      { i: "vealMince", q: 500, u: "g" },
      { i: "carrot", q: 3, u: "pc", x: ["finely chopped", "fijngehakt"] },
      { i: "onion", q: 3, u: "pc", x: ["finely chopped", "fijngehakt"] },
      { i: "garlic", q: 6, u: "clove", x: ["finely chopped", "fijngehakt"] },
      { i: "egg", q: 3, u: "pc" },
      { i: "salt", q: 2, u: "tsp" },
      { i: "pepper", q: 1, u: "tsp", x: ["black", "zwart"] },
      { i: "sugar", x: ["a bit", "een beetje"] },
      { i: "msg", x: ["a bit", "een beetje"] },
      { i: "lumpiaWrap", q: 1, u: "pack", x: ["about 50, thawed", "ongeveer 50, ontdooid"] },
      { i: "oil", x: ["for frying", "om te frituren"] }
    ],
    steps: [
      ["Mix the pork, veal, carrots, onions, garlic, eggs, salt, pepper, sugar and MSG well.", "Meng het varkens- en kalfsgehakt, de wortels, ajuinen, look, eieren, zout, peper, suiker en ve-tsin goed."],
      ["Lay a wrapper in front of you with a corner pointing at you. Put 1½ to 2 tablespoons of filling on it in a thin line, fold in both sides and roll up tightly. Seal the end with a little water.", "Leg een vel voor je met een punt naar je toe. Leg er 1½ tot 2 eetlepels vulling op in een dunne lijn, vouw beide zijkanten in en rol strak op. Plak het uiteinde dicht met een beetje water."],
      ["Heat a layer of oil of about {cm5} in a deep pan to {C175}.", "Verhit een laag olie van ongeveer {cm5} in een diepe pan tot {C175}."],
      ["Fry in batches for 4 to 5 min, until golden and crispy and the filling is cooked through (74°C, 165°F). Drain on paper towel.", "Frituur in porties 4 tot 5 min, tot ze goudbruin en krokant zijn en de vulling gaar is (74°C, 165°F). Laat uitlekken op keukenpapier.", { min: 4, extra: 1 }]
    ]
  }
];
