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
     serves with per: "batch" when the note gives no number of people | act can be left out when no time is known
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
  peanuts: { n: ["peanuts", "pindanoten"], a: "pantry" },
  riceFlour: { n: ["rice flour", "rijstbloem"], alt: ["tepung beras"], a: "pantry", cup: 142, by: "cup" },
  coconutMilk: { n: ["coconut milk", "kokosmelk"], alt: ["gata"], a: "pantry", cup: 240 },
  cassava: { n: ["cassava", "cassave"], a: "produce" },
  coffeeMilk: { n: ["coffee milk", "koffiemelk"], a: "dairy", cup: 252 },
  condensedMilk: { n: ["condensed milk", "gecondenseerde melk"], a: "pantry", cup: 306 },
  carrot: { n: ["carrot|carrots", "wortel|wortels"], a: "produce" },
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
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "ladyfingers" },
      { i: "egg", q: 2, u: "pc", x: ["plus egg white, beaten to snow", "plus eiwit, tot sneeuw geklopt"] },
      { i: "sugar", q: [2, 3], u: "tbsp", x: ["about", "ongeveer"] },
      { i: "mascarpone", q: 200, u: "g" },
      { i: "cognac", q: 1, u: "shot" },
      { i: "cocoa" },
      { i: "chocolate" }
    ],
    steps: [],
    ask: [
      ["The steps: Mom's note only has the ingredients.", "De bereiding: op mama's briefje staan enkel de ingrediënten."],
      ["Eggs: 2 whole eggs plus an extra egg white, or are the whites of those 2 eggs beaten?", "Eieren: 2 hele eieren plus een extra eiwit, of wordt het eiwit van die 2 eieren geklopt?"],
      ["Sugar: 2 to 3 tablespoons? The unit is hard to read.", "Suiker: 2 tot 3 eetlepels? De eenheid is moeilijk leesbaar."],
      ["How many ladyfingers, and how much cocoa and chocolate?", "Hoeveel lange vingers, en hoeveel cacao en chocolade?"],
      ["Are the ladyfingers dipped in coffee? The note doesn't mention any.", "Worden de lange vingers in koffie gedipt? Het briefje vermeldt er geen."],
      ["For how many people is it?", "Voor hoeveel personen is het?"]
    ]
  },
  {
    id: "chocolate-mousse", art: ["amalfi", "s3"], cat: "desserts", cuisine: "other", main: "chocolate",
    name: ["Chocolate mousse", "Chocolademousse"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "darkChocolate", q: 200, u: "g" },
      { i: "butter", q: 50, u: "g" },
      { i: "egg", q: 4, u: "pc" },
      { i: "sugar", q: 180, u: "g" },
      { i: "water", x: ["2 spoons", "2 lepels"] }
    ],
    steps: [
      ["Break the chocolate into small pieces. Put it in a saucepan with the butter and 2 spoons of water. Melt over low heat, stirring with a wooden spoon.", "Breek de chocolade in kleine stukjes. Doe ze in een kookpan met de boter en 2 lepels water. Laat smelten op een laag vuur en roer met een houten lepel."],
      ["Take it off the heat once it has melted. Stir in the egg yolks with a fork or the wooden spoon.", "Haal van het vuur als alles gesmolten is. Roer de eierdooiers erdoor met een vork of de houten lepel."],
      ["Add the sugar right away and mix very well, off the heat, until the sugar melts.", "Voeg meteen de suiker toe en meng heel goed, van het vuur, tot de suiker smelt."],
      ["Beat the egg whites to snow. Fold half of it into the chocolate very carefully, then the other half in the same way.", "Klop de eiwitten tot sneeuw. Spatel de helft heel voorzichtig door de chocolade en daarna de andere helft op dezelfde manier."]
    ],
    ask: [
      ["2 spoons of water: tablespoons or teaspoons?", "2 lepels water: eetlepels of koffielepels?"],
      ["How long does it go in the fridge?", "Hoelang moet ze in de koelkast?"],
      ["For how many people is it?", "Voor hoeveel personen is het?"]
    ]
  },
  {
    id: "torta-cake", art: ["sea", "s3"], cat: "desserts", cuisine: "filipino", main: "egg",
    name: ["Torta cake", "Tortacake"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "egg", x: ["only the yolks, 6 or 8", "enkel de dooiers, 6 of 8"] },
      { i: "sugar", q: 1.5, u: "cup" },
      { i: "milk", q: 240, u: "ml" },
      { i: "selfRising", q: 2, u: "cup" },
      { i: "vanilla", q: 1, u: "tsp" },
      { i: "oil", q: 120, u: "ml" },
      { g: ["On top", "Bovenop"] },
      { i: "butter", x: ["or cheese", "of kaas"] },
      { i: "gratedCheese" },
      { i: "sugar" }
    ],
    steps: [
      ["Beat the egg yolks and sugar until the mixture is lemon colored.", "Klop de eierdooiers en suiker tot het mengsel citroengeel is."],
      ["Add the oil, then the milk, and keep beating.", "Voeg de olie toe en dan de melk, en blijf kloppen."],
      ["Add the flour and vanilla.", "Voeg de bloem en vanille toe."],
      ["Bake at {C175} until brown.", "Bak op {C175} tot de cake bruin is."],
      ["When it's done, put butter or grated cheese and sugar on top.", "Doe er na het bakken boter of gemalen kaas en suiker op."]
    ],
    ask: [
      ["6 or 8 egg yolks? The number was written over.", "6 of 8 eierdooiers? Het cijfer is overschreven."],
      ["How long does it bake, and in what size of pan?", "Hoelang moet hij bakken, en in welke vorm?"],
      ["How much butter or cheese and sugar goes on top?", "Hoeveel boter of kaas en suiker komt erop?"],
      ["For how many people is it?", "Voor hoeveel personen is het?"]
    ]
  },
  {
    id: "pan-de-sal", art: ["beach", "olivebranch"], cat: "breakfast", cuisine: "filipino", main: "other",
    name: ["Pan de sal", "Pan de sal"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "flour", q: 5.5, u: "cup" },
      { i: "yeast", q: 2, u: "pack" },
      { i: "sugar", q: 0.75, u: "cup" },
      { i: "evapMilk", q: 400, u: "ml", x: ["warm", "warm"] },
      { i: "egg", q: 4, u: "pc" },
      { i: "shortening", q: 0.5, u: "cup" },
      { i: "salt", q: 1, u: "tsp" }
    ],
    steps: [
      ["Let the yeast, sugar and milk rise.", "Laat de gist, suiker en melk rijzen."],
      ["Mix with the flour.", "Meng met de bloem."],
      ["Bake, going up gradually from {C120} to {C165}.", "Bak en verhoog de oven geleidelijk van {C120} naar {C165}."]
    ],
    ask: [
      ["When do the eggs, shortening and salt go in?", "Wanneer gaan de eieren, het bakvet en het zout erbij?"],
      ["How long does it rise, and does the dough rise a second time?", "Hoelang moet het rijzen, en rijst het deeg een tweede keer?"],
      ["How long does it bake, and how many rolls does it make?", "Hoelang moet het bakken, en hoeveel broodjes zijn het?"],
      ["What size are the yeast packets, and is it dry or fresh yeast?", "Hoe groot zijn de zakjes gist, en is het droge of verse gist?"]
    ]
  },
  {
    id: "french-apple-cake", art: ["tower", "s1"], cat: "desserts", cuisine: "french", main: "fruit",
    name: ["French apple cake", "Franse appelcake"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "selfRising", q: 200, u: "g" },
      { i: "sugar", q: 200, u: "g", x: ["white, plus extra for on top", "wit, plus extra voor erop"] },
      { i: "butter", q: 200, u: "g", x: ["melted, plus extra for the pan", "gesmolten, plus extra voor de vorm"] },
      { i: "egg", q: 3, u: "pc", x: ["beaten", "losgeklopt"] },
      { i: "apple", q: 2, u: "pc", x: ["big, Reinette", "grote, Reinette"] }
    ],
    steps: [
      ["Butter the sides and bottom of a cake pan and dust them with a little self-rising flour.", "Vet de zijkanten en bodem van een cakevorm in met boter en bestuif met een beetje zelfrijzende bloem."],
      ["Put the flour, sugar, melted butter and beaten eggs together and mix well with a mixer. Pour into the pan.", "Doe de bloem, suiker, gesmolten boter en losgeklopte eieren bij elkaar en meng goed met de mixer. Giet in de vorm."],
      ["Cut the apples into small pieces and spread them all over the batter. Sprinkle with extra sugar.", "Snijd de appels in kleine stukjes en verdeel ze over het deeg. Bestrooi met extra suiker."],
      ["Bake for around 50 min at {C180}.", "Bak ongeveer 50 min op {C180}.", { min: 50, extra: 5 }]
    ],
    ask: [
      ["What does \"no. 3 oven\" at the bottom of the page mean: the oven setting or the rack?", "Wat betekent \"no. 3 oven\" onderaan de pagina: de ovenstand of de richel?"],
      ["For how many people is it?", "Voor hoeveel personen is het?"]
    ]
  },
  {
    id: "classic-pancakes", art: ["beach", "s2"], cat: "breakfast", cuisine: "other", main: "other",
    name: ["Classic pancakes", "Klassieke pannenkoeken"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "selfRising", q: 500, u: "g" },
      { i: "milk", q: 500, u: "ml" },
      { i: "water", q: 500, u: "ml" },
      { i: "butter", q: 150, u: "g", x: ["melted", "gesmolten"] },
      { i: "egg", q: 2, u: "pc", x: ["split", "gesplitst"] },
      { i: "vanillaSugar", q: 2, u: "pack" }
    ],
    steps: [
      ["Put the flour and vanilla sugar in a pot. Add the milk and stir.", "Doe de bloem en vanillesuiker in een pot. Voeg de melk toe en roer."],
      ["Add the egg yolks and the water and keep stirring.", "Voeg de eierdooiers en het water toe en blijf roeren."],
      ["Add the egg whites last, beaten to snow.", "Voeg als laatste de eiwitten toe, tot sneeuw geklopt."]
    ],
    ask: [
      ["When does the melted butter go in? It's in the ingredients but not in the steps.", "Wanneer gaat de gesmolten boter erbij? Ze staat bij de ingrediënten maar niet in de bereiding."],
      ["Does the batter need to rest?", "Moet het beslag rusten?"],
      ["How many pancakes does it make?", "Hoeveel pannenkoeken zijn het?"]
    ]
  },
  {
    id: "brussels-waffles", art: ["sea", "s1"], cat: "breakfast", cuisine: "belgian", main: "other",
    name: ["Classic Brussels waffles", "Klassieke Brusselse wafels"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "selfRising", q: 500, u: "g" },
      { i: "water", q: 750, u: "ml" },
      { i: "egg", q: [3, 4], u: "pc", x: ["split: 3 big or 4 small ones", "gesplitst: 3 grote of 4 kleine"] },
      { i: "butter", q: 150, u: "g", x: ["melted", "gesmolten"] },
      { i: "vanillaSugar", q: 1, u: "pack" }
    ],
    steps: [
      ["Mix the flour and vanilla sugar in a pot with half of the water, stirring.", "Meng de bloem en vanillesuiker in een pot met de helft van het water en roer."],
      ["Add the egg yolks and the rest of the water, and keep stirring.", "Voeg de eierdooiers en de rest van het water toe en blijf roeren."],
      ["Add the melted butter and the egg whites, beaten to snow.", "Voeg de gesmolten boter en de eiwitten toe, tot sneeuw geklopt."]
    ],
    ask: [
      ["How long do they bake in the waffle iron, and how hot?", "Hoelang bakken ze in het wafelijzer, en hoe heet?"],
      ["How many waffles does it make?", "Hoeveel wafels zijn het?"]
    ]
  },
  {
    id: "sunburst-chicken", art: ["sails", "s2"], cat: "mains", cuisine: "other", main: "chicken",
    name: ["Sunburst chicken", "Sunburst chicken"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "drumstick" },
      { i: "salt" },
      { i: "pepper" },
      { i: "vinegar" },
      { i: "lemon" },
      { i: "flour" },
      { i: "egg" },
      { i: "oil", x: ["pure", "pure"] }
    ],
    steps: [
      ["Marinate the drumsticks overnight in salt, pepper, vinegar and lemon.", "Marineer de kippenbouten een nacht in zout, peper, azijn en citroen."],
      ["Drain off the marinade. Beat an egg and spread it over the chicken, or mix it in.", "Giet de marinade af. Klop een ei los en bestrijk de kip ermee, of meng het eronder."],
      ["Coat with a little flour and fry one by one.", "Haal door een beetje bloem en bak ze een voor een."]
    ],
    ask: [
      ["All amounts: how many drumsticks, and how much vinegar, lemon and flour?", "Alle hoeveelheden: hoeveel kippenbouten, en hoeveel azijn, citroen en bloem?"],
      ["The words after \"pure oil\" and at the edge of the last lines are faded. Is anything missing about the oil or the frying?", "De woorden na \"pure oil\" en aan de rand van de laatste regels zijn vervaagd. Ontbreekt er iets over de olie of het bakken?"],
      ["How long do they fry?", "Hoelang moeten ze bakken?"],
      ["For how many people is it?", "Voor hoeveel personen is het?"]
    ]
  },
  {
    id: "banana-cake", art: ["beach", "s2"], cat: "desserts", cuisine: "other", main: "fruit",
    name: ["Banana cake", "Bananencake"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "flour", q: 2.5, u: "cup" },
      { i: "egg", q: 3, u: "pc" },
      { i: "sugar", q: 1.5, u: "cup" },
      { i: "buttermilk", q: 160, u: "ml" },
      { i: "margarine", q: 0.6667, u: "cup", x: ["or oil", "of olie"] },
      { i: "banana", q: 2, u: "pc" },
      { i: "peanuts", x: ["1¼, grated (unit not noted)", "1¼, geraspt (eenheid niet genoteerd)"] }
    ],
    steps: [
      ["Bake for 45 min at {C175}.", "Bak 45 min op {C175}.", { min: 45, extra: 5 }]
    ],
    ask: [
      ["How do you make the batter? The note only has the oven time.", "Hoe maak je het beslag? Op het briefje staat enkel de oventijd."],
      ["Baking powder and baking soda (1¼ tsp each) are crossed out. Is the flour self-rising?", "Bakpoeder en baksoda (elk 1¼ tl) zijn doorstreept. Is de bloem zelfrijzend?"],
      ["1¼ of peanuts: cups?", "1¼ pindanoten: cups?"],
      ["For how many people is it?", "Voor hoeveel personen is het?"]
    ]
  },
  {
    id: "puto", art: ["sails", "olivebranch"], cat: "desserts", cuisine: "filipino", main: "rice",
    name: ["Puto (Filipino rice cake)", "Puto (Filipijnse rijstcake)"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "riceFlour", q: 1, u: "cup", x: ["the note says tepung beras", "op het briefje: tepung beras"] },
      { i: "vanillaSugar", q: 2, u: "pack" },
      { i: "sugar", q: 1, u: "cup", x: ["white", "wit"] },
      { i: "coconutMilk", q: 2, u: "can" },
      { i: "flour", x: ["estimate", "op het gevoel"] },
      { i: "egg", q: 2, u: "pc" },
      { i: "yeast", x: ["or \"viking\"", "of \"viking\""] }
    ],
    steps: [],
    ask: [
      ["The steps: Mom's note only has the ingredients. Is it steamed, and for how long?", "De bereiding: op mama's briefje staan enkel de ingrediënten. Wordt het gestoomd, en hoelang?"],
      ["The last line looks like \"gist or viking\". What is viking, and how much yeast?", "De laatste regel lijkt op \"gist or viking\". Wat is viking, en hoeveel gist?"],
      ["Roughly how much flour, and what size are the cans of coconut milk?", "Hoeveel bloem ongeveer, en hoe groot zijn de blikken kokosmelk?"],
      ["How many does it make?", "Hoeveel stuks zijn het?"]
    ]
  },
  {
    id: "cassava-cake", art: ["tower", "s3"], cat: "desserts", cuisine: "filipino", main: "other",
    name: ["Cassava cake", "Cassavecake"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "egg", q: 3, u: "pc" },
      { i: "coconutMilk", q: 720, u: "ml" },
      { i: "cassava", q: 1000, u: "g", x: ["the note says \"pure\"", "op het briefje: \"pure\""] },
      { i: "coffeeMilk", q: 240, u: "ml", x: ["as a substitute", "als vervanging"] },
      { i: "butter", q: 0.25, u: "cup", x: ["or margarine", "of margarine"] },
      { g: ["Topping", "Topping"] },
      { i: "condensedMilk" },
      { i: "coconutMilk", q: 240, u: "ml" },
      { i: "flour", q: 3, u: "tbsp" },
      { i: "egg", q: 1, u: "pc" }
    ],
    steps: [
      ["Bake for 1 hour at {C175}.", "Bak 1 uur op {C175}.", { min: 60, extra: 5 }]
    ],
    ask: [
      ["How do you mix it, and does the topping go on before or during baking?", "Hoe meng je alles, en komt de topping erop voor of tijdens het bakken?"],
      ["2 cups of sugar is crossed out. No sugar at all?", "2 cups suiker is doorstreept. Helemaal geen suiker?"],
      ["What does the coffee milk replace?", "Wat vervangt de koffiemelk?"],
      ["Does \"pure\" mean plain cassava or purée?", "Betekent \"pure\" gewone cassave of puree?"],
      ["How much condensed milk?", "Hoeveel gecondenseerde melk?"],
      ["For how many people is it?", "Voor hoeveel personen is het?"]
    ]
  },
  {
    id: "lumpia", art: ["sea", "rosemary"], cat: "starters", cuisine: "filipino", main: "other",
    name: ["Lumpia", "Loempia"], kitchen: ["Mom", "Mama"],
    serves: 1, per: "batch", src: ["Mom's cookbook", "Mama's kookboek"],
    ing: [
      { i: "pepper", x: ["black", "zwart"] },
      { i: "salt" },
      { i: "egg", q: 3, u: "pc" },
      { i: "sugar", x: ["a bit", "een beetje"] },
      { i: "carrot" },
      { i: "garlic" },
      { i: "onion" },
      { i: "msg" }
    ],
    steps: [],
    ask: [
      ["The steps: Mom's note only has the ingredients.", "De bereiding: op mama's briefje staan enkel de ingrediënten."],
      ["The title says \"1 kilo\". Of which meat? No meat is listed.", "Bij de titel staat \"1 kilo\". Van welk vlees? Er staat geen vlees bij."],
      ["Which wrappers, and how many?", "Welke loempiavellen, en hoeveel?"],
      ["3 eggs? The number was written over, and there is a loose + behind it.", "3 eieren? Het cijfer is overschreven en er staat nog een losse + achter."],
      ["How many carrots, onions and cloves of garlic?", "Hoeveel wortels, ajuinen en teentjes look?"],
      ["Fried in oil, and for how long?", "Gebakken in olie, en hoelang?"]
    ]
  }
];
