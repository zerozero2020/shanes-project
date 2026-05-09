const D = {
  valle: {
    name:"Valle d'Aosta", color:"#2D6A4F", mapId:"mv",
    motto:"La cucina delle montagne — Mountain cuisine",
    spec:["Fontina DOP","Lard d'Arnad DOP","Jambon de Bosses DOP","Mocetta","Grappa di Montagna"],
    seasons:{
      spring:["Wild Alpine herbs","Spring lamb","Dandelion greens","Fresh trout"],
      summer:["Wild berries (bilberry, raspberry)","Mountain mushrooms","Wildflower honey","Alpine trout"],
      autumn:["Chestnuts","Polenta corn","Game meats (venison, chamois)","Fontina cave-aging peak"],
      winter:["Aged Fontina","Cured mountain meats","Root vegetables","Dried beans & barley"]
    },
    dishes:[
      {n:"Fonduta Valdostana",s:"winter",d:"Melted Fontina with egg yolks & milk — the ultimate Alpine dip"},
      {n:"Carbonade Valdostana",s:"winter",d:"Beef braised slowly in red wine — the original mountain stew"},
      {n:"Polenta Concia",s:"autumn",d:"Polenta layered with Fontina & butter — pure Alpine comfort"},
      {n:"Zuppa Valpellinentze",s:"winter",d:"Layered bread, Savoy cabbage & Fontina soup"},
      {n:"Boudin",s:"yearround",d:"Spiced blood sausage with beets & potatoes"},
      {n:"Tegole",s:"yearround",d:"Crispy almond & hazelnut wafer cookies, thin as roof tiles"}
    ],
    history:`<strong>Valle d'Aosta</strong>, Italy's smallest and highest region, sits at the convergence of France, Switzerland, and Italy. Its cuisine was forged by alpine necessity — the brutal winters shaped a diet of <strong>preserved meats, aged cheeses, and hearty grain dishes</strong>.\n\nRoman legions established routes through the Great St. Bernard Pass, and medieval traders crossing the Alps brought culinary exchange. The region's signature cheese, <strong>Fontina</strong>, has been documented since 1270 CE — one of Italy's oldest named cheeses. Alpine herdsmen brought cattle to high summer pastures (alpeggio), producing milk transformed into Fontina, naturally cave-aged in mountain tunnels carved from the rock.\n\nThe <strong>Carbonade</strong> shares DNA with French Carbonnade Flamande — a relic of centuries under the House of Savoy, which ruled both sides of the Alps. This cross-cultural blending is the soul of Valdostana cooking: French refinement meeting Alpine ruggedness.`,
    recipes:[
      {
        n:"Fonduta Valdostana",s:"❄️ Winter Classic",
        ing:["400g Fontina DOP, rind removed, diced small","200ml whole milk","3 large egg yolks","30g unsalted butter","White pepper","Black truffle (optional)","Crusty bread or polenta to serve"],
        steps:["Soak diced Fontina in milk 2 hours (or overnight). The milk partially digests the cheese for a smoother melt.","Place bowl over simmering bain-marie. Melt butter, add Fontina-milk mixture. Stir gently but constantly.","Keep heat very low — never above 60°C. Stir 10–12 min until completely smooth and silky.","Remove from heat, beat in egg yolks one at a time until glossy. Season with white pepper.","Shave truffle over the top and serve immediately in the pot with bread and polenta for dipping."]
      },
      {
        n:"Polenta Concia",s:"🍂 Autumn Comfort",
        ing:["400g coarse-grain polenta flour","1.5L water (or half milk for richness)","150g Fontina DOP, cubed","80g Toma di Gressoney, grated","100g cold unsalted butter, cubed","Salt to taste"],
        steps:["Bring salted water to a rolling boil. Pour polenta in a thin stream, whisking constantly to prevent lumps.","Reduce heat to lowest setting. Cook 40–50 min, stirring frequently with a long wooden spoon.","When polenta pulls cleanly from the sides, fold in Fontina cubes and grated Toma.","Remove from heat immediately. Beat in cold butter cubes vigorously until completely melted.","Serve piping hot — it should be rich, dense, and beautifully stretchy. Never let it sit."]
      }
    ]
  },

  piemonte: {
    name:"Piemonte", color:"#8B2E2E", mapId:"mp",
    motto:"La terra del tartufo e del Barolo — Land of truffle & Barolo",
    spec:["White Truffle (Alba) DOP","Barolo DOCG","Barbaresco DOCG","Hazelnuts di Langhe IGP","Cardoon of Nizza","Acciughe del Monferrato"],
    seasons:{
      spring:["Asparagus (Santena & Rivoli)","Wild garlic","Spring peas","Baby artichokes"],
      summer:["Sweet Cuneo peppers","Tomatoes","Zucchini flowers","Peaches of Moncalieri"],
      autumn:["White truffles (Oct–Dec, peak)","Porcini mushrooms","Hazelnuts","Cardoon"],
      winter:["Bagna càuda vegetables","Aged Castelmagno DOP","Cured Culatello","Winter endive"]
    },
    dishes:[
      {n:"Bagna Càuda",s:"winter",d:"Communal warm anchovy-garlic dip — the soul of Piemontese winter"},
      {n:"Tajarin al Tartufo Bianco",s:"autumn",d:"48-yolk pasta, shaved white Alba truffle — luxury at its purest"},
      {n:"Brasato al Barolo",s:"winter",d:"Beef braised 4 hours in Barolo — the kings' wine, the kings' dish"},
      {n:"Vitello Tonnato",s:"summer",d:"Chilled veal with creamy tuna-caper sauce — a Savoy classic"},
      {n:"Agnolotti dal Plin",s:"yearround",d:"Hand-pinched pasta filled with braised meats — Piemonte's crown jewel"},
      {n:"Bonet",s:"yearround",d:"Bittersweet chocolate & amaretto pudding — a 13th century recipe"}
    ],
    history:`<strong>Piemonte</strong> (literally "foot of the mountains") was the powerful heartland of the House of Savoy — the dynasty that unified Italy in 1861. This aristocratic heritage left an indelible mark: Piemonte has one of Italy's most <strong>sophisticated, refined, and historically conscious food cultures</strong>.\n\nThe Savoy court demanded elegance, and so Piemontese cooks elevated every ingredient. The <strong>White Truffle of Alba</strong> (Tuber magnatum pico) is found only in Piemonte and a few other spots, making it the world's most expensive ingredient — a single specimen can fetch thousands of euros. The annual <strong>Fiera del Tartufo</strong> in Alba dates to 1929.\n\n<strong>Barolo</strong> was transformed from a sweet wine into the dry "king of wines" in the 19th century through collaboration with French oenologist Louis Oudart and the Cavour family — the same Cavour who engineered Italian unification.\n\nPiemonte also gave the world <strong>Nutella</strong> — born from WWII rationing when Turin pastry maker Pietro Ferrero stretched scarce chocolate with abundant local hazelnuts. And in 1989, journalist Carlo Petrini founded the <strong>Slow Food movement</strong> in the town of Bra, here in Piemonte, in direct protest of a McDonald's opening near Rome's Spanish Steps.`,
    recipes:[
      {
        n:"Bagna Càuda",s:"❄️ Winter Ritual",
        ing:["100g quality anchovy fillets in olive oil","8 garlic cloves, peeled","200ml extra virgin olive oil (Ligurian style)","80g unsalted butter","Assorted vegetables: cardoon, sweet peppers, fennel, celery, carrots, Jerusalem artichokes","Crusty country bread"],
        steps:["Slice garlic paper-thin. Simmer in olive oil over the lowest possible heat for 15 min — soft and golden but absolutely not browned.","Add anchovy fillets, stir and press until completely dissolved. Another 5 min. The anchovy nearly disappears into the oil.","Add butter, stir until melted and emulsified into a warm, savory lake. Season if needed.","Transfer to a ceramic 'fojòt' pot with a candle underneath. This is crucial — bagna càuda must stay warm at the table.","Dip raw and lightly cooked vegetables directly into the warm sauce. This is communal food — share one pot around the table."]
      },
      {
        n:"Agnolotti dal Plin",s:"🗓 Year Round",
        ing:["Pasta: 300g '00' flour, 3 large eggs, 1 tsp salt","Filling: 200g braised pork, 100g braised beef, 50g cooked Savoy cabbage, 60g Parmigiano, 1 egg, nutmeg","To serve: brown butter, fresh sage, aged Parmigiano"],
        steps:["Make pasta: combine flour, eggs, salt. Knead vigorously 10 min until silky-smooth. Wrap, rest 30 min at room temperature.","Make filling: pulse braised meats, cooked cabbage, Parmigiano, egg, and nutmeg until a fine, fragrant paste.","Roll pasta extremely thin (setting 6–7 on machine). Work quickly — it dries fast.","Pipe small mounds of filling (smaller than a marble) in a line along the pasta edge, 2cm apart. Fold dough over.","Press firmly between each mound to seal — this pressing action is the 'plin' (the pinch). Cut with a fluted wheel. Cook in salted boiling water 2–3 min. Dress with brown butter and sage only."]
      }
    ]
  },

  liguria: {
    name:"Liguria", color:"#1B5E8A", mapId:"ml",
    motto:"Il profumo del mare e del basilico — Scent of sea and basil",
    spec:["Genovese Basil DOP","Taggiasca Olives DOP","Ligurian Anchovies IGP","Focaccia di Recco","Farinata di Ceci"],
    seasons:{
      spring:["Fresh Genovese basil","Baby artichokes","Wild greens (preboggion mix)","Fresh fava beans"],
      summer:["Tomatoes","Zucchini flowers","Sea bass & branzino","Mussels from La Spezia"],
      autumn:["Porcini mushrooms","Chestnuts","Salt cod","Dried borlotti beans"],
      winter:["Salted anchovies","Salt cod (baccalà)","Dried herbs","Winter vegetables for minestrone"]
    },
    dishes:[
      {n:"Pesto alla Genovese",s:"summer",d:"The world's most famous sauce — pounded fresh basil, pine nuts & Parmigiano"},
      {n:"Trofie al Pesto",s:"summer",d:"Twisted pasta with pesto, boiled potato & green beans — the authentic combination"},
      {n:"Farinata",s:"yearround",d:"Chickpea flour flatbread baked in a wood-fired oven at 300°C"},
      {n:"Focaccia Genovese",s:"yearround",d:"Thick, oily, dimpled flatbread sprinkled with coarse sea salt — Liguria's daily bread"},
      {n:"Buridda",s:"winter",d:"Sailor's fish stew with anchovies, pine nuts, capers & mushrooms"},
      {n:"Pandolce Genovese",s:"winter",d:"Spiced, dense Christmas bread with candied fruit — from the Genoese galleys"}
    ],
    history:`<strong>Liguria</strong> is a thin crescent of coastline squeezed between the Alps and the Ligurian Sea. Its capital <strong>Genoa</strong> was among the most powerful maritime republics of medieval Europe, rivaling Venice for control of Mediterranean trade routes. This seafaring heritage is encoded in every recipe.\n\nGenovese sailors needed <strong>food that would survive months at sea without refrigeration</strong>. This gave rise to salted anchovies, Taggiasca olive oil (the terraced hillside trees were planted centuries ago on slopes where no other farming was possible), dried legumes, and hardtack.\n\n<strong>Farinata</strong> is legend-born: during a sea battle, barrels of chickpea flour, olive oil, and seawater mixed in the hold. When spread on deck to dry in the Sicilian sun, the resulting cake was discovered to be delicious. Whether myth or fact, it captures the Ligurian genius for improvisation.\n\n<strong>Pesto alla Genovese</strong> dates to at least the 19th century, though its ancestor — a garlic paste called agliata — is medieval. Authentic pesto uses only basil from the DOP-protected microclimate of Pra' near Genoa. The sea air and specific soil produce uniquely small, sweet leaves with almost no clove-like taste. The <strong>World Pesto Championship</strong> (Campionato Mondiale del Pesto) is held in Genoa every two years — in a marble mortar, strictly by hand.`,
    recipes:[
      {
        n:"Pesto alla Genovese",s:"☀️ Summer",
        ing:["50g fresh Genovese basil DOP (small, young leaves only)","30g Italian pine nuts (not Chinese — different flavor)","2 small garlic cloves","50g Parmigiano Reggiano aged 24 months, finely grated","20g Pecorino Sardo, grated","100–120ml Ligurian extra virgin olive oil (delicate, not peppery)","Pinch of coarse sea salt"],
        steps:["Crush garlic clove with salt in marble mortar until paste. Add pine nuts and pound gently to a rough cream.","Add basil in small batches. Use a rotating, crushing motion — never a pounding action which bruises and oxidizes the basil.","Work until a smooth, bright-green cream. The smell should be intoxicatingly fresh.","Add grated Parmigiano and Pecorino. Fold in by hand with a spatula, not the pestle.","Add olive oil slowly in a thin drizzle, folding until smooth and emulsified. Never blend — heat destroys flavor. Serve on trofie with boiled potato and green beans."]
      },
      {
        n:"Farinata",s:"🗓 Year Round",
        ing:["300g chickpea (gram) flour","900ml warm water","80ml quality extra virgin olive oil","1.5 tsp fine sea salt","Fresh rosemary leaves","Freshly cracked black pepper"],
        steps:["Whisk flour into water gradually in a bowl to avoid lumps. Whisk in salt and olive oil. The batter should be thin — like a crêpe batter.","Rest uncovered at room temperature minimum 4 hours, ideally overnight. Skim and discard any foam that rises.","Preheat oven to maximum (ideally 300°C / 580°F). Put a 32cm copper or cast iron pan inside to heat 10 min.","Carefully remove pan. Film with olive oil, pour batter to 5mm depth. Scatter rosemary and pepper over.","Bake 15–20 min until golden-brown with darker spots. The center should be barely set, almost custardy — not firm throughout. Eat within 5 minutes, directly from the pan."]
      }
    ]
  },

  lombardia: {
    name:"Lombardia", color:"#B07800", mapId:"mlb",
    motto:"Il cuore della pianura — Heart of the Po plain",
    spec:["Grana Padano DOP","Gorgonzola DOP","Bresaola della Valtellina IGP","Taleggio DOP","Cotechino Modena IGP","Luganega sausage"],
    seasons:{
      spring:["Asparagus di Cantello","Peas & fava beans","Artichokes","Fresh ricotta"],
      summer:["Lake fish (lavarello, trout)","Zucchini","Tomatoes","Freshwater crayfish"],
      autumn:["Porcini mushrooms","Pumpkin (for tortelli)","Carnaroli rice harvest","Chestnut"],
      winter:["Cotechino","Aged Grana Padano (20+ months)","Braised meats","Winter root vegetables"]
    },
    dishes:[
      {n:"Risotto alla Milanese",s:"yearround",d:"Saffron-gold risotto — Milan's identity dish, registered as cultural heritage"},
      {n:"Osso Buco in Gremolata",s:"winter",d:"Cross-cut braised veal shank with lemon-herb gremolata — always served with risotto"},
      {n:"Cotoletta alla Milanese",s:"yearround",d:"Bone-in breaded veal chop — the direct ancestor of the Wiener Schnitzel"},
      {n:"Pizzoccheri della Valtellina",s:"winter",d:"Buckwheat pasta with Fontina, Valtellina butter & Savoy cabbage"},
      {n:"Cassoeula",s:"winter",d:"Pork ribs & luganega sausage slow-braised with Savoy cabbage after first frost"},
      {n:"Panettone",s:"winter",d:"Milan's towering Christmas bread with candied orange & sultanas — now global"}
    ],
    history:`<strong>Lombardia</strong> is Italy's economic powerhouse and most populous region. Milan was the capital of the Western Roman Empire in the 4th century CE, then passed through Visconti, Sforza, and Habsburg Spanish rule — each dynasty leaving culinary fingerprints.\n\n<strong>Risotto alla Milanese</strong> has a delightful origin story: in 1574, a stained-glass apprentice working on Milan Cathedral allegedly added saffron — used to color glass — to the wedding risotto as a prank. The golden dish was declared a triumph. The Po Valley rice varieties — <strong>Carnaroli</strong> and <strong>Vialone Nano</strong> — were cultivated in canals built by the Visconti dukes in the 14th century, transforming the flat plains into the rice capital of Europe.\n\n<strong>Panettone</strong> has a sweeter legend: a Milanese nobleman named Ughetto fell in love with Toni the baker's daughter. To impress her, he enriched the bread dough with butter, eggs, and candied fruit. The townsfolk called it "pan de Toni" (Toni's bread). By 1919, Angelo Motta began mass-producing it, inventing the tall paper mold still used today.\n\n<strong>Gorgonzola</strong> cheese takes its name from the town near Milan where it was first made around 879 CE — making it one of the world's oldest documented blue cheeses, born when a cheesemaker left a batch of warm curds overnight and returned to find blue veins of mold had threaded through it.`,
    recipes:[
      {
        n:"Risotto alla Milanese",s:"🗓 Year Round",
        ing:["350g Carnaroli rice (not Arborio — Carnaroli is essential)","1.2L rich beef/veal stock, kept very hot","Large pinch of saffron threads","1 medium golden onion, finely diced","150ml dry white wine","80g cold unsalted butter, cubed","70g Parmigiano Reggiano, grated","30g beef bone marrow (traditional, optional)","Salt & white pepper"],
        steps:["Steep saffron threads in 3 tbsp of hot stock. Let infuse 10 min — it should be a deep, intense gold.","In a heavy wide pan, sauté onion gently in half the butter 10 min — soft, sweet, no color.","Add bone marrow if using, then rice. Toast 2 min, stirring — edges turn translucent.","Pour in wine. Stir constantly until completely absorbed. Now add stock one ladle at a time, always stirring.","At 14 min, stir in saffron infusion. Cook 3–4 more min. Rice should be al dente with a creamy sauce.","Pull off heat. Vigorously beat in cold butter cubes and Parmigiano — this is mantecatura. Risotto should flow like lava. Rest 60 seconds. Serve immediately."]
      },
      {
        n:"Osso Buco alla Milanese",s:"❄️ Winter",
        ing:["4 veal shanks, cross-cut 4cm thick","Flour for dusting","1 onion, 1 carrot, 2 celery stalks — finely diced","200ml dry white wine","400ml veal or chicken stock","300g crushed tomatoes","40g butter + oil","Gremolata: zest of 1 lemon, 1 garlic clove, handful flat parsley — all finely minced"],
        steps:["Tie kitchen twine around each shank to maintain shape during braising. Season generously, dredge in flour.","Brown shanks in butter and oil over high heat — 3 min each side. Deep caramel color. Remove and rest.","Sauté soffritto in same pan 10 min. Add wine, reduce by half, scraping up all caramelized bits.","Add tomatoes and stock. Nestle shanks in upright (marrow side up — never let it fall out). Cover tightly.","Braise on very low heat or 160°C oven for 1.5–2 hours. Shanks are done when a fork slides in and out of the meat with zero resistance.","Scatter gremolata over the shanks just before serving — never cook it in. Serve only with saffron risotto."]
      }
    ]
  },

  trentino: {
    name:"Trentino-Alto Adige", color:"#3D6B45", mapId:"mt",
    motto:"Tra le Dolomiti — Between the Dolomites",
    spec:["Speck Alto Adige IGP","Apple of Val di Non DOP","Gewürztraminer DOCG","Grappa del Trentino","Puzzone di Moena cheese"],
    seasons:{
      spring:["White asparagus","Wild alpine herbs","Spring lamb","Elderflower"],
      summer:["Val di Non apples (early)","Wild bilberries","Freshwater trout & char","Elderflower cordial"],
      autumn:["Chestnuts","Porcini & chanterelles","Grape harvest","Game: chamois, venison, roe deer"],
      winter:["Speck Alto Adige","Bread canederli","Aged mountain cheeses","Dried apple slices (Dörrbirnen)"]
    },
    dishes:[
      {n:"Canederli in Brodo",s:"winter",d:"Bread & speck dumplings in clear broth — the heartbeat of Tyrolean cuisine"},
      {n:"Strangolapreti",s:"yearround",d:"Spinach-bread dumplings with brown butter & sage — 'priest-stranglers'"},
      {n:"Strudel di Mele",s:"autumn",d:"Paper-thin pastry wrapped around cinnamon apples — the Austrian legacy"},
      {n:"Gulasch Trentino",s:"winter",d:"Slow-cooked paprika beef stew — the direct Austrian inheritance"},
      {n:"Smacafam",s:"winter",d:"Baked polenta cake with luganega sausage — Carnevale feast food"},
      {n:"Zelten",s:"winter",d:"Christmas fruit & nut bread with dried figs, walnuts & grappa"}
    ],
    history:`<strong>Trentino-Alto Adige</strong> is Italy's most culturally bifurcated region. The southern Trentino speaks Italian; the northern Alto Adige (called Südtirol — South Tyrol — in German) is majority German-speaking. Until 1919, the entire region was part of the <strong>Austro-Hungarian Empire</strong>, and this heritage shapes its cuisine more than any Italian influence.\n\n<strong>Speck</strong> is the region's crown. It is neither Italian prosciutto nor German bacon — it is something uniquely its own: salt-cured with mountain herbs and juniper, then cold-smoked over beechwood, then air-dried in mountain winds for minimum 22 weeks. This tripartite process (curing, smoking, drying) was refined in the Middle Ages and has a paper trail going back to the 13th century.\n\n<strong>Canederli</strong> (Knödel in German) embody the region's peasant philosophy of absolute zero waste. Stale bread — the backbone of Alpine winter — was mixed with eggs, milk, speck scraps, and herbs to make filling, nourishing dumplings that could be served in broth, with butter, or fried.\n\nThe <strong>apple orchards of Val di Non</strong> were already prized by medieval monasteries. Today Trentino produces 10% of all European apples, and the cool Alpine air combined with intense Dolomite sunlight produces fruit of extraordinary aromatic complexity — the same reason the local Gewürztraminer wine smells like rose petals and lychee.`,
    recipes:[
      {
        n:"Canederli in Brodo",s:"❄️ Winter",
        ing:["300g stale white bread, crusts on, cut in small cubes","150ml warm whole milk","100g Speck Alto Adige IGP, finely diced (skin removed)","2 large eggs","1 small onion, finely diced, sautéed golden in butter","3 tbsp chives, chopped","2 tbsp flat-leaf parsley, chopped","3–4 tbsp plain flour","1.5L clear beef or capon broth","Nutmeg, salt"],
        steps:["Soak bread cubes in warm milk 20 min. Squeeze gently — bread should be moist but not wet.","Mix soaked bread with eggs, sautéed onion, diced speck, herbs, flour, salt, and fresh nutmeg. Combine thoroughly.","Rest mixture 15 min — this helps it bind. Test: if a ball falls apart in water, add a little more flour.","With wet hands, form balls the size of a golf ball. Compress firmly — they must be dense and round.","Bring broth to a gentle simmer (not boil). Add canederli and cook 15 min. Serve 2–3 per person in generous bowls of broth, garnished with chives."]
      },
      {
        n:"Strudel di Mele",s:"🍂 Autumn",
        ing:["Pastry: 250g '00' flour, 1 egg, 80ml warm water, 2 tbsp sunflower oil, pinch salt","Filling: 1kg tart apples (Renette or Granny Smith), 80g sugar, 80g raisins soaked in grappa, 60g pine nuts, 2 tsp cinnamon, zest of 1 lemon","Buttered breadcrumbs: 4 tbsp fine breadcrumbs toasted in 30g butter until golden"],
        steps:["Make dough: combine all pastry ingredients, knead 10 min until very elastic and smooth. This dough must stretch without tearing. Wrap and rest 1 hour.","Peel, core, thinly slice apples. Toss with sugar, drained raisins, pine nuts, cinnamon, and lemon zest.","On a large floured tablecloth, roll dough as thin as possible, then stretch gently with the backs of your hands until nearly transparent — you should read text through it.","Scatter buttered breadcrumbs across dough (they absorb apple juice and keep pastry crisp). Spread filling along one long edge, leaving a 5cm border.","Using the tablecloth, roll the strudel over itself into a log. Seal edges and transfer to a baking sheet. Brush generously with melted butter.","Bake at 180°C for 40–45 min until deeply golden. Brush with butter once more midway. Dust with icing sugar. Serve warm."]
      }
    ]
  },

  veneto: {
    name:"Veneto", color:"#B84A22", mapId:"mv2",
    motto:"La Serenissima a tavola — The Most Serene Republic at table",
    spec:["Prosecco di Conegliano DOCG","Radicchio di Treviso IGP","Asiago DOP","Amarone della Valpolicella DOCG","Soave DOC","Baccalà Vicentino"],
    seasons:{
      spring:["White asparagus of Bassano del Grappa","Fresh peas","Spring herbs","Baby artichokes"],
      summer:["Zucchini blossoms","Cherries of Marostica","Sea fish & Adriatic seafood","Radicchio di Chioggia"],
      autumn:["Radicchio di Treviso (peak)","Porcini","Grape harvest (Amarone)","Polenta corn"],
      winter:["Baccalà (dried stockfish)","Luganega & smoked meats","Aged Asiago (stravecchio)","Dried beans & barley"]
    },
    dishes:[
      {n:"Risi e Bisi",s:"spring",d:"Rice with fresh spring peas — once served to the Doge of Venice on St. Mark's Day"},
      {n:"Baccalà alla Vicentina",s:"winter",d:"Dried Norwegian stockfish slow-cooked in milk & anchovy for 4 hours"},
      {n:"Risotto al Radicchio di Treviso",s:"autumn",d:"Creamy risotto with bitter-sweet radicchio & red wine"},
      {n:"Sarde in Saor",s:"summer",d:"Fried sardines in sweet-sour onion marinade — Venice's 1,000-year-old recipe"},
      {n:"Fegato alla Veneziana",s:"yearround",d:"Calf's liver with white wine & long-cooked onions — a Venetian staple since antiquity"},
      {n:"Tiramisù",s:"yearround",d:"Born in Treviso ca. 1969 — mascarpone, espresso & savoiardi — the world's favourite Italian dessert"}
    ],
    history:`<strong>Veneto</strong> was the heartland of the <strong>Serenissima Repubblica di Venezia</strong> — for over a thousand years one of the most powerful maritime states in the world. Venice controlled the spice trade between East and West, and this commercial empire reaching Constantinople, Alexandria, and Beirut shaped Venetian cuisine into something uniquely cosmopolitan.\n\nSpices were Venice's currency. <strong>Black pepper, cinnamon, nutmeg, cloves, saffron</strong> — all flowed through the Rialto before reaching Europe. They found their way into Venetian kitchens through sheer abundance. The sweet-sour technique in <strong>Sarde in Saor</strong> — vinegar, caramelized onions, pine nuts, and raisins — is a direct echo of Arab and Byzantine influence absorbed through seven centuries of trade.\n\n<strong>Baccalà alla Vicentina</strong> has a precise origin: in 1432, Venetian merchant Pietro Querini was shipwrecked near the Lofoten Islands of Norway. The locals fed him stockfish — wind-dried Norwegian cod. He was so impressed he brought it back to Vicenza, where it became an obsession. The Confraternita del Baccalà alla Vicentina has guarded the recipe since 1987.\n\n<strong>Tiramisù</strong> was created circa 1969–1971 at Le Beccherie restaurant in Treviso by pastry chef Loli Linguanotto — originally without alcohol, designed as an energizing dessert (tirami sù = pick me up). Within a decade it had conquered the world.`,
    recipes:[
      {
        n:"Risi e Bisi",s:"🌸 Spring",
        ing:["300g Vialone Nano rice","1kg fresh peas in pods (or 400g shelled peas)","1.2L light chicken stock, hot","1 small white onion, finely diced","60g pancetta or guanciale, diced","70g Parmigiano Reggiano, grated","50g unsalted butter","Handful flat-leaf parsley, chopped","Salt & white pepper"],
        steps:["Shell peas. Keep pods — simmer them in the stock 20 min. Strain out pods, discard. Keep the pea-infused stock hot.","Sauté pancetta and onion in butter until soft and faintly golden, about 10 min.","Add half the shelled peas to the pancetta. Cook 5 min, slightly mashing some peas into the base.","Add rice and toast 2 min. Begin adding hot stock ladle by ladle, stirring as for risotto.","Add remaining peas at the 12-minute mark. Continue cooking 5–6 more min. Risi e bisi should be much looser than risotto — almost a thick soup.","Stir in butter, Parmigiano, and parsley. The dish should 'wave' when you shake the plate. Serve immediately."]
      },
      {
        n:"Tiramisù",s:"🗓 Year Round",
        ing:["500g mascarpone, room temperature","5 large egg yolks","150g caster sugar","300ml strong espresso, cooled to room temperature","3 tbsp Marsala wine or aged rum (optional but traditional)","24–28 Savoiardi (ladyfinger biscuits)","Unsweetened cocoa powder for dusting"],
        steps:["Beat egg yolks and sugar with electric mixer on high speed 6–7 min until pale, thick, and tripled in volume — the ribbon stage.","Gently fold in mascarpone with a spatula in three additions. Work carefully to keep the mixture airy and smooth.","Mix espresso and alcohol in a shallow bowl. Dip each savoiardo — 1 second on each side only. They should be moist but not disintegrating.","Line a 30x20cm dish with one layer of soaked savoiardi. Spread half the mascarpone cream. Dust generously with cocoa.","Repeat: second layer of savoiardi, remaining cream, final cocoa dusting. Cover tightly with cling film.","Refrigerate minimum 6 hours, overnight is ideal. The flavors merge and deepen. Dust with fresh cocoa just before serving."]
      }
    ]
  },

  friuli: {
    name:"Friuli-Venezia Giulia", color:"#6A3575", mapId:"mf",
    motto:"Al confine dei sapori — At the frontier of flavors",
    spec:["San Daniele DOP prosciutto","Montasio DOP","Friulano wine DOC","Ramandolo DOCG","Slivovitz plum grappa","Gubana pastry"],
    seasons:{
      spring:["Wild herbs (dandelion, hop shoots)","Spring lamb","Asparagus","Elderflower"],
      summer:["Adriatic seafood","Cherries & plums","Corn for polenta","Prosciutto aging (summer heat intensifies cure)"],
      autumn:["Porcini & chanterelles","Small white truffles","Game (pheasant, deer)","Grape harvest"],
      winter:["San Daniele prosciutto (best in winter)","Aged Montasio frico","Barley soups","Root vegetables"]
    },
    dishes:[
      {n:"Frico Croccante",s:"yearround",d:"Crispy fried Montasio cheese disc — Friuli's one-ingredient miracle"},
      {n:"Jota",s:"winter",d:"Sauerkraut, smoked pork & borlotti bean soup — central European-Italian fusion"},
      {n:"Cjarsons",s:"yearround",d:"Half-moon pasta with sweet-savory filling of raisins, chocolate, herbs & smoked ricotta"},
      {n:"Gubana",s:"yearround",d:"Spiral pastry filled with walnuts, raisins, pine nuts & grappa — Natisone Valley treasure"},
      {n:"Blecs",s:"winter",d:"Irregular buckwheat pasta squares with venison or mushroom ragù"},
      {n:"Boreto alla Graisana",s:"yearround",d:"Grado's ancient fisherman's stew — fish, white wine, black pepper & vinegar"}
    ],
    history:`<strong>Friuli-Venezia Giulia</strong> is Italy's most culturally layered border region — a meeting place of Italian, Slovenian, Austrian, Friulian, and Central European identities. Trieste, its cosmopolitan capital, was the main seaport of the Austro-Hungarian Empire and one of Europe's great literary cities (James Joyce wrote Dubliners here).\n\n<strong>San Daniele</strong> prosciutto has been made in the hills above Udine since at least the 10th century, when Celtic tribes in these valleys first learned to cure pork with local salt. The microclimate is the secret: cold mountain air meeting warm Adriatic breezes creates ideal curing conditions. San Daniele hams are distinguished from Parma by being cured with the trotter still attached — giving them a characteristic flat, guitar-like shape.\n\n<strong>Frico</strong> — the fried Montasio cheese disc — was born of peasant ingenuity. Scraps and hardened rinds of Montasio were stir-fried with potatoes and onion to make a meal from nothing. Today it is considered the region's most beloved dish, served in two forms: soft and yielding (with potato) or cracking-crispy (pure aged cheese, fried alone until it forms a golden lace).\n\n<strong>Cjarsons</strong> — half-moon pasta with fillings that might include raisins, dark chocolate, herbs, cinnamon, smoked ricotta, and local grappa — are a living fossil of Habsburg sweet-savory cooking, a flavor combination found across the old Austro-Hungarian empire that Italian cuisine otherwise rarely visits.`,
    recipes:[
      {
        n:"Frico Croccante",s:"🗓 Year Round",
        ing:["400g Montasio cheese, aged 12+ months, coarsely grated (younger Montasio won't crisp properly)","Neutral oil or lard, just enough to film the pan","Optional (for softer version): 1 medium potato, boiled and mashed"],
        steps:["Heat a small (20cm) non-stick or cast iron pan over medium heat. Film with the thinnest layer of oil.","Add grated Montasio in an even layer — about 5–6mm thick. Spread to a neat circle.","Cook without touching or moving for 3–4 min. The edges will turn gold first, then bubble across the whole surface.","Carefully flip with a wide thin spatula — it will be fragile. Cook 2 more min until deep golden-amber on the second side.","Slide immediately onto a flat plate or drape over an inverted bowl to shape a dome while still pliable. It firms as it cools. Eat within 3 minutes — it becomes chewy once completely cold."]
      },
      {
        n:"Jota",s:"❄️ Winter",
        ing:["300g dried borlotti beans, soaked overnight in cold water","300g sauerkraut (Crauti), rinsed under cold water","200g smoked pork ribs or guanciale, cut in chunks","2 bay leaves, 3 garlic cloves","1 tbsp lard or pork fat","1 tbsp plain flour","Cumin seeds, black pepper, salt"],
        steps:["Drain soaked beans. Simmer with bay leaves and 2 garlic cloves in fresh water 45–50 min until just tender. Drain, reserving all the cooking liquid.","In a large heavy pot, melt lard over medium heat. Add 1 crushed garlic clove and sauté 2 min until fragrant.","Add rinsed sauerkraut and smoked pork. Cook 5 min, stirring. Add beans and enough bean cooking water to cover everything generously.","Simmer 30–40 min until pork is falling-tender and soup is fragrant and murky.","Mix flour with a ladle of hot soup to a smooth paste. Stir back into the pot to thicken slightly. Add cumin and adjust seasoning.","Jota dramatically improves overnight — make it the day before if possible. Serve with crusty rye bread."]
      }
    ]
  },

  emilia: {
    name:"Emilia-Romagna", color:"#9B2335", mapId:"me",
    motto:"La Grassa — The Fat One",
    spec:["Parmigiano Reggiano DOP","Prosciutto di Parma DOP","Aceto Balsamico Tradizionale di Modena DOP","Mortadella Bologna IGP","Lambrusco DOC","Culatello di Zibello DOP"],
    seasons:{
      spring:["White asparagus (Santarcangelo)","Fresh herbs","Spring lamb","New garlic"],
      summer:["San Marzano tomatoes for passata","Prosciutto peak aging","Adriatic fish (Rimini coast)","Peaches & pears"],
      autumn:["Porcini mushrooms","Pumpkin (for tortelli di zucca)","Lambrusco grape harvest","Black truffles (Emilia hills)"],
      winter:["Cotechino & Zampone","Aged Parmigiano (30-36+ months)","Bollito misto","Lasagne al forno with ragù"]
    },
    dishes:[
      {n:"Tagliatelle al Ragù Bolognese",s:"yearround",d:"The original Bolognese — slow-cooked beef & pork, on tagliatelle only. Never spaghetti"},
      {n:"Tortellini in Brodo",s:"winter",d:"Tiny pork-filled pasta rings in capon broth — Christmas gold in every spoonful"},
      {n:"Lasagne al Forno",s:"winter",d:"Green spinach pasta, béchamel, slow ragù & Parmigiano — baked perfection"},
      {n:"Mortadella di Bologna",s:"yearround",d:"The world's most misunderstood meat: silky, spiced pork with pistachios — no relation to American 'bologna'"},
      {n:"Piadina Romagnola",s:"yearround",d:"Paper-thin flatbread with squacquerone cheese & San Daniele prosciutto — Romagna's street food"},
      {n:"Zampone con Lenticchie",s:"winter",d:"Stuffed pig's trotter with lentils — the New Year's Eve dish, eaten for luck"}
    ],
    history:`<strong>Emilia-Romagna</strong> is universally recognized as the gastronomic capital of Italy, and by many accounts the world. The <strong>Via Emilia</strong> — a Roman road built in 187 BCE — ran arrow-straight through the heart of this region, and the wealthy cities that rose along it — Parma, Modena, Bologna, Ferrara — became medieval and Renaissance courts of extraordinary culinary sophistication.\n\n<strong>Parmigiano Reggiano</strong> was first made by Cistercian monks near Parma in the 12th century, using abundant milk from local cattle grazing the Po Valley's rich pastures. Each wheel requires 550 liters of milk and 12–36 months of aging. Giovanni Boccaccio in 1353 described mountains of freshly grated Parmigiano in his Decameron — already iconic, already beloved.\n\n<strong>Prosciutto di Parma</strong> dates to at least 100 BCE when Cato the Elder described the curing of pork near Parma. The pigs are fed on whey from Parmigiano production — a 1,000-year-old circular economy. The specific microclimate of the Parma hills, with winds blowing from the Apennines, is legally protected as the only place Parma prosciutto may be cured.\n\n<strong>Aceto Balsamico Tradizionale</strong> of Modena is aged minimum 12 years (Extravecchio 25+ years) in a series of progressively smaller barrels of chestnut, cherry, mulberry, ash, and juniper. Noble Modenese families passed their barrel sets as inheritances — some active series are over 200 years old.\n\nIn 1982, the <strong>official dimensions of tagliatelle</strong> were registered with the Bologna Chamber of Commerce: 8mm wide when cooked, representing 1/12,270th the height of the Asinelli Tower. Bologna does not jest about its pasta.`,
    recipes:[
      {
        n:"Ragù alla Bolognese (autentico)",s:"🗓 Year Round",
        ing:["300g coarsely minced or hand-chopped beef (chuck or brisket)","150g minced pork","100g pancetta tesa, finely diced","1 onion, 1 carrot, 2 celery stalks — the soffritto, finely diced","150ml dry white wine","200ml whole milk","200g crushed tomatoes (small amount — this is not a tomato sauce)","30g unsalted butter","Nutmeg, salt, black pepper","Fresh tagliatelle to serve"],
        steps:["Render pancetta in butter in a heavy pot over medium heat 4 min. Add soffritto, cook gently 15 min — soft, golden, fragrant.","Raise heat to high. Add beef and pork. Break up and cook until ALL liquid has evaporated and meat is deeply browned — at least 15–18 min. This step is non-negotiable.","Pour in wine. Stir and cook until completely evaporated. The pan should be nearly dry.","Add crushed tomatoes and just enough water to barely cover. Reduce heat to the lowest possible simmer.","Cook uncovered 2.5–3 hours. Add a small splash of water occasionally if it dries out. In the final 20 min, stir in milk and a grating of nutmeg.","Sauce should be deep brick-brown, dense, and fragrant. Never saucy or watery. Serve only on fresh egg tagliatelle — this is law in Bologna."]
      },
      {
        n:"Tortellini in Brodo",s:"❄️ Christmas",
        ing:["Pasta: 300g '00' flour, 3 large eggs","Filling: 100g Prosciutto di Parma, 100g mortadella, 100g pork loin (roasted), 100g Parmigiano Reggiano, 1 egg, fresh nutmeg","Broth: 1 whole capon, 500g beef brisket, 1 celery stick, 1 carrot, 1 onion — simmered 3 hours minimum"],
        steps:["Make broth: simmer capon and beef with vegetables in cold water 3–4 hours. Skim continuously. Strain through muslin. The broth must be crystal-clear and deeply golden.","Make pasta: knead flour and eggs 10 min until very smooth. Rest 30 min. Roll paper-thin.","Make filling: pulse all filling ingredients finely in a food processor. It should be a cohesive, fragrant paste — not chunky.","Cut pasta into 4cm squares. Place a lentil-sized amount of filling at center. Fold into a triangle, pressing out all air.","Wrap the long edge of the triangle around your fingertip, overlapping the two corners, and press to seal. They should look like tiny Venus navels.","Cook tortellini in gently simmering broth 2.5–3 min. Serve in generous, deep bowls with plenty of broth. Never serve dry — tortellini without brodo is a different dish entirely."]
      }
    ]
  }
};

const RLIST = [
  {id:'valle',  name:"Valle d'Aosta",        desc:"Alpine mountain cuisine"},
  {id:'piemonte', name:"Piemonte",            desc:"Truffle, Barolo & refinement"},
  {id:'liguria',  name:"Liguria",             desc:"Pesto, seafood & focaccia"},
  {id:'lombardia',name:"Lombardia",           desc:"Risotto, Panettone & Gorgonzola"},
  {id:'trentino', name:"Trentino-Alto Adige", desc:"Alpine Austro-Italian fusion"},
  {id:'veneto',   name:"Veneto",              desc:"Venice, Prosecco & Tiramisù"},
  {id:'friuli',   name:"Friuli-Venezia Giulia",desc:"Border flavors & San Daniele"},
  {id:'emilia',   name:"Emilia-Romagna",      desc:"The 'Fat One' — ragù, Parmigiano & balsamico"}
];

let cur = null, season = 'all', tab = 'overview';

const rl = document.getElementById('rlist');
RLIST.forEach(r => {
  const d = document.createElement('div');
  d.className = 'rchip'; d.id = 'chip-'+r.id;
  d.onclick = () => pick(r.id);
  d.innerHTML = `<div class="rchip-dot" style="background:${D[r.id].color}"></div>
    <div><div class="rchip-name">${r.name}</div><div class="rchip-desc">${r.desc}</div></div>`;
  rl.appendChild(d);
});

function setSeason(s, btn) {
  season = s;
  document.querySelectorAll('.sbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (cur) render(cur);
}

function pick(id) {
  cur = id; tab = 'overview';
  document.querySelectorAll('.rp').forEach(p => { p.className.baseVal = 'rp dim'; });
  const m = document.getElementById(D[id].mapId);
  if (m) m.className.baseVal = 'rp active';
  document.querySelectorAll('.rchip').forEach(c => c.classList.remove('active'));
  const ch = document.getElementById('chip-'+id);
  if (ch) { ch.classList.add('active'); ch.scrollIntoView({block:'nearest',behavior:'smooth'}); }
  render(id);
}

const sdot = {spring:'dsp',summer:'dsu',autumn:'dau',winter:'dwi',yearround:'dyr'};
const slbl = {spring:'🌸 Spring',summer:'☀️ Summer',autumn:'🍂 Autumn',winter:'❄️ Winter',yearround:'🗓 Year Round'};
const scls = {spring:'sp',summer:'su',autumn:'sa',winter:'sw'};
const seasons_all = ['spring','summer','autumn','winter'];

function render(id) {
  const r = D[id];
  document.getElementById('wel').style.display = 'none';

  let dishes = r.dishes;
  if (season !== 'all') dishes = r.dishes.filter(d => d.s === season || d.s === 'yearround');

  const seasons_show = season === 'all' ? seasons_all : [season];
  let seasHTML = seasons_show.map(s =>
    `<div class="sblock"><span class="stitle ${scls[s]}">${slbl[s]}</span>
    <div class="pills">${r.seasons[s].map(i=>`<span class="pill">${i}</span>`).join('')}</div></div>`
  ).join('');

  const tabs = ['overview','dishes','history','recipes'];
  const tabBar = `<div class="tabs">${tabs.map(t =>
    `<button class="tab ${t===tab?'on':''}" onclick="switchTab('${t}')">${t.charAt(0).toUpperCase()+t.slice(1)}</button>`
  ).join('')}</div>`;

  const overviewHTML = `
    <div class="sgrid">
      <div class="icard wide">
        <div class="clabel">🏅 Specialties &amp; DOP / IGP Products</div>
        <div class="spec-wrap">${r.spec.map(s=>`<span class="spec-tag" style="background:${r.color}22;color:${r.color};border:1px solid ${r.color}44">${s}</span>`).join('')}</div>
      </div>
      <div class="icard wide">
        <div class="clabel">🌿 Seasonal Ingredients</div>
        ${seasHTML}
      </div>
    </div>`;

  const dishesHTML = dishes.length === 0
    ? `<div style="color:var(--muted);font-style:italic;padding:1rem 0">No dishes match this season. Try "All Seasons."</div>`
    : `<div class="dlist">${dishes.map(d=>`
      <div class="ditem">
        <div class="ddot ${sdot[d.s]||'dyr'}"></div>
        <div>
          <div class="dname">${d.n}</div>
          <div class="dinfo">${slbl[d.s]||'Year Round'} · ${d.d}</div>
        </div>
      </div>`).join('')}</div>`;

  const histHTML = `<div class="icard wide"><div class="clabel">📜 Culinary History</div>
    <div class="hist">${r.history.replace(/\n/g,'<br><br>')}</div></div>`;

  const recHTML = `<div class="rgrid">${r.recipes.map(rec=>`
    <div class="rcard">
      <div class="rcard-head" style="border-left-color:${r.color}">
        <div class="rcname">${rec.n}</div>
        <div class="rcseason">${rec.s}</div>
      </div>
      <div class="rcard-body">
        <div class="rslabel">Ingredients</div>
        <div class="ring">${rec.ing.map(i=>`· ${i}`).join('<br>')}</div>
        <div class="rslabel">Method</div>
        <ol class="rsteps">${rec.steps.map(s=>`<li><span>${s}</span></li>`).join('')}</ol>
      </div>
    </div>`).join('')}</div>`;

  document.getElementById('rc').innerHTML = `
    <div class="rdetail">
      <div class="rhead">
        <div class="rcolor-bar" style="background:${r.color}"></div>
        <div>
          <div class="rtag">Northern Italy · Culinary Region</div>
          <div class="rname">${r.name}</div>
          <div class="rmotto">"${r.motto}"</div>
        </div>
      </div>
      ${tabBar}
      <div class="tc ${tab==='overview'?'on':''}" id="tc-overview">${overviewHTML}</div>
      <div class="tc ${tab==='dishes'?'on':''}" id="tc-dishes">${dishesHTML}</div>
      <div class="tc ${tab==='history'?'on':''}" id="tc-history">${histHTML}</div>
      <div class="tc ${tab==='recipes'?'on':''}" id="tc-recipes">${recHTML}</div>
    </div>`;
}

function switchTab(t) {
  tab = t;
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', b.textContent.toLowerCase() === t));
  document.querySelectorAll('.tc').forEach(c => c.classList.toggle('on', c.id === 'tc-'+t));
}

pick('emilia');
