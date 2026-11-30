/* Logos : créer un logo, de la recherche à la livraison */

/* Étapes : [titre, ce qu'on fait, livrable] */
const LOGO_STEPS=[
["Comprendre la marque","Avant le moindre trait : que fait le client, pour qui, avec quelles valeurs ? On résume la marque en trois adjectifs.","Un brief écrit et trois mots-clés validés par le client."],
["Regarder les concurrents","Rassembler 15 à 20 logos du même secteur et repérer ce que tout le monde fait : mêmes couleurs, mêmes formes, mêmes polices.","Une planche de benchmark avec les codes à garder et ceux à casser."],
["Carte mentale et moodboard","Partir des trois mots-clés, noter toutes les associations d'idées, puis réunir des images qui donnent l'ambiance.","Une carte mentale et une planche d'ambiance."],
["Croquis : la quantité d'abord","Au crayon, pas à l'ordinateur. Beaucoup de petites vignettes rapides, sans juger. Essayez chaque idée en logotype, en symbole, en emblème.","Deux ou trois pages de croquis (30 vignettes minimum)."],
["Choisir trois pistes","Garder les idées les plus fortes et les plus différentes entre elles. Pour chacune, choisir la famille de logo qui lui va.","Trois pistes, chacune expliquée en une phrase."],
["Construire en noir et blanc","Vectoriser dans Illustrator ou Figma sur une grille de construction. Travailler la typo : choix, crénage, retouches de lettres.","Les trois pistes propres, en noir et blanc."],
["Couleur et typographie","La couleur arrive en dernier : une ou deux, choisies pour leur sens et leur contraste. Vérifier que la police reste lisible en petit.","Les pistes en couleur, présentées en situation (mockups)."],
["Tester, ajuster, livrer","Faire le test du logo, recueillir des retours, corriger, puis préparer toutes les versions et tous les formats.","Les fichiers du logo et une mini charte graphique."]];

/* Questions à poser avant de dessiner un logo */
const LOGO_BRIEF=["Que fait la marque, en une phrase ?","À qui s'adresse-t-elle (âge, habitudes, attentes) ?","Quelles sont ses valeurs ? Si c'était une personne, comment serait-elle ?","Quels trois adjectifs doit-on ressentir en voyant le logo ?","Qu'est-ce qu'elle ne veut surtout pas évoquer ?","Qui sont ses concurrents ? Lesquels admire-t-elle, lesquels n'aime-t-elle pas ?","Où le logo sera-t-il utilisé : enseigne, application, réseaux, emballage, broderie ?","Faut-il garder quelque chose de l'ancien logo ?","Le nom est-il court ou long ? Existe-t-il un sigle ou des initiales ?","Combien de pistes et d'allers-retours sont prévus, pour quel budget et quel délai ?"];

/* La recherche : [titre, intro, conseils] */
const LOGO_RECH=[
["Le benchmark","Regarder ce que font les autres pour ne pas leur ressembler.",["Cherchez les logos du secteur dans votre ville, en France et à l'étranger.","Collez-les sur une même planche et classez-les par couleur, puis par forme.","Notez ce qui revient partout : c'est le code du secteur.","Décidez : garder un code pour être compris, en casser un pour être remarqué."]],
["La carte mentale","Trouver des idées moins évidentes que la première.",["Écrivez le métier ou le nom au centre de la feuille.","Tracez des branches : objets, gestes, lieux, matières, sensations, histoire.","Allez jusqu'au deuxième ou troisième niveau : c'est là que se cachent les bonnes idées.","Entourez les mots qui collent aux trois adjectifs du brief."]],
["Le moodboard","Fixer une ambiance avant de choisir des formes.",["15 à 25 images, pas seulement des logos : matières, photos, architecture, affiches anciennes.","Ajoutez des pistes de couleurs et de typos.","Outils : Pinterest, Milanote, FigJam, ou des ciseaux et de la colle.","Faites-le valider par le client avant de dessiner : on évite les mauvaises surprises."]]];

/* Ce qui fait un bon logo : [qualité, explication] */
const LOGO_QUAL=[
["Simple","Une seule idée, peu d'éléments. Ce qui est simple se reconnaît vite et se retient."],
["Mémorable","Après l'avoir vu cinq secondes, on doit pouvoir le redessiner de tête."],
["Lisible","Net en tout petit (icône d'onglet, 16 px) comme en très grand (enseigne)."],
["Intemporel","Il s'appuie sur les valeurs de la marque, pas sur la mode du moment. Il doit tenir dix ans."],
["Pertinent","Il parle à la bonne cible : une crèche et un cabinet d'avocats n'ont pas la même énergie."],
["Unique","Il ne ressemble ni aux concurrents ni à un logo connu."],
["Déclinable","Il fonctionne en noir, en négatif, en symbole seul, à l'horizontale comme à la verticale."]];

/* Erreurs de débutant */
const LOGO_ERR=["Commencer directement sur l'ordinateur","Garder sa première idée (c'est souvent celle de tout le monde)","Dessiner le métier au pied de la lettre : des ciseaux pour un coiffeur, une dent pour un dentiste","Trop de détails, de couleurs, de dégradés ou d'ombres","Une police à la mode ou illisible en petit","Partir d'un seul logo trouvé sur Pinterest jusqu'à le copier","Utiliser une icône gratuite ou une image générée par IA : le logo ne sera pas protégeable","Présenter une seule piste, sur fond blanc, sans contexte"];

/* Test final (case à cocher) */
const LOGO_TEST=["Reconnaissable en noir et blanc","Lisible à 16 px (icône d'onglet) et à 2 cm de large","Fonctionne sur fond clair et sur fond foncé","Se retient : on peut le redessiner de tête après 5 secondes","Fonctionne en symbole seul, dans un rond (avatar des réseaux)","Ne ressemble à aucun concurrent (recherche par image sur Google Lens)","On retrouve les trois adjectifs du brief","Testé en situation : carte de visite, enseigne, réseaux, emballage","Montré à quelqu'un qui ne connaît pas le projet","Nom vérifié sur data.inpi.fr"];

/* Livraison : [version, format, pour quoi] */
const LOGO_LIV=[
["Logo principal en couleur","AI, PDF ou SVG (vectoriel)","Impression, enseigne, toutes les tailles"],
["Versions noir et blanc (négatif)","SVG + PNG transparent","Fonds foncés, tampon, gravure, impression en une couleur"],
["Versions horizontale et verticale","SVG + PNG transparent","S'adapter au format : bandeau, carré, affiche"],
["Symbole seul","SVG + PNG 1000 × 1000 px","Photo de profil des réseaux, application"],
["Icône d'onglet (favicon)","SVG, ou PNG 32 et 180 px","Onglet du navigateur, écran d'accueil du téléphone"],
["Codes couleur","CMJN, RVB, hexadécimal, Pantone","Imprimeur, site web, cohérence partout"],
["Mini charte graphique","PDF","Zone de protection, taille minimale, couleurs, polices, interdits"]];
