// DÉVELOPPEMENT WEB — L1 INFO (licence d’informatique, 1re année).
// Matière `info-web`, classe « L1 info ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse) ; le code est cité en ligne, en gras, sans astérisque (il casserait
// le rendu du gras) et sans accent grave (les chaînes JavaScript sont écrites avec des guillemets).

const brut = {
  slug: 'info-web',
  nom: 'Développement web',

  titreMigration: 'DÉVELOPPEMENT WEB L1 INFO — HTML, CSS, JAVASCRIPT ET DOM (3 chapitres)',

  motif: `Contenu de la matière info-web de la licence d’informatique,
première année (classe « L1 info »).

Trois chapitres : HTML et la structure d’une page ; CSS et la mise en page ; JavaScript
et le DOM. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 info'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'HTML et la structure d’une page',
          axe: 'Développement web — 1re année',
          lecon: {
            titre: 'Décrire le contenu et son sens avec des balises',
            cours: `Une page web est un document que le navigateur télécharge, puis affiche. Trois langages se partagent le travail : **HTML** décrit le **contenu et sa structure**, **CSS** son **apparence**, **JavaScript** son **comportement**. HTML (HyperText Markup Language) est un langage de **balisage**, non de programmation : il ne calcule rien, il dit « ceci est un titre, ceci est une liste, ceci est un lien ».

## Balises, éléments, attributs
Un **élément** est formé d’une balise ouvrante, d’un contenu et d’une balise fermante : **<p>Bonjour</p>**. Certains éléments sont **vides**, sans contenu ni balise fermante : **<br>** (saut de ligne), **<img>**, **<input>**. Un **attribut** précise un élément, sous la forme nom="valeur" : **<a href="page.html">**. Les éléments s’**imbriquent** : un élément ouvert dans un autre doit être refermé avant lui.

## Le squelette d’une page
Toute page HTML5 suit le même squelette :
- **<!DOCTYPE html>** : déclare le standard HTML5 et évite le « mode de compatibilité » du navigateur ;
- **<html lang="fr">** : l’élément **racine**, avec la langue de la page ;
- **<head>** : métadonnées non affichées, dont **<meta charset="UTF-8">** (l’encodage des caractères, indispensable pour les accents) et **<title>**, le titre de l’onglet ;
- **<body>** : tout ce qui est affiché.

## Le texte et les listes
- Les **titres** vont de **<h1>** à **<h6>** : ils hiérarchisent le contenu. Une page ne devrait avoir **qu’un seul h1**, et les niveaux ne sont pas choisis pour leur taille, mais pour leur sens ; la taille se règle en CSS.
- **<p>** : paragraphe ; **<strong>** : importance ; **<em>** : emphase.
- **<ul>** : liste **non ordonnée** (à puces) ; **<ol>** : liste **ordonnée** (numérotée) ; **<li>** : un élément de liste.

## Liens et images
- Un **lien** s’écrit **<a href="https://exemple.fr">texte du lien</a>** ; l’attribut href contient la destination, relative (**page2.html**) ou absolue.
- Une **image** s’écrit **<img src="chat.jpg" alt="Un chat gris">**. L’attribut **alt** donne un **texte alternatif** : lu par les lecteurs d’écran, affiché si l’image ne charge pas, utile au référencement.

## Les tableaux
**<table>** contient des lignes **<tr>**, elles-mêmes composées de cellules d’en-tête **<th>** et de cellules de données **<td>**. Les tableaux servent aux **données**, pas à la mise en page.

## Les formulaires
Un **<form>** regroupe des champs : **<input type="text">**, **<input type="email">**, **<input type="checkbox">**, **<textarea>**, **<select>**, et un bouton **<button>**. Chaque champ est associé à un **<label>** par l’attribut for, qui reprend l’identifiant (**id**) du champ : cliquer sur l’étiquette active alors le champ, ce qui aide aussi les lecteurs d’écran.

## La sémantique
Des balises de structure donnent un **sens** aux zones de la page, mieux que des <div> anonymes : **<header>** (en-tête), **<nav>** (navigation), **<main>** (contenu principal, **un seul** par page), **<section>**, **<article>**, **<aside>** (contenu annexe), **<footer>** (pied de page). Cette structure sert l’**accessibilité** (navigation au clavier, lecteurs d’écran) et le **référencement**.

## Attributs globaux
**id** identifie un élément de façon **unique** dans la page ; **class** regroupe des éléments partageant un style ; **lang**, **title**, **style** sont d’usage fréquent.

> HTML répond à la question « qu’est-ce que c’est ? », pas à la question « à quoi ça ressemble ? ».

!> L’erreur classique : choisir une balise pour son apparence. Un titre ne devient pas un h3 parce qu’on le veut en petit : on garde le niveau logique et l’on règle la taille en CSS.

## Cas pratique
*Situation.* Écrire la structure d’une page de présentation d’un club de sport, avec un titre, une navigation à deux liens, une liste d’activités et une image.

*Analyse.* On commence par **<!DOCTYPE html>**, puis **<html lang="fr">**. Le **<head>** reçoit le **<meta charset="UTF-8">** et un **<title>**. Dans le **<body>**, un **<header>** contient le **<h1>** du nom du club et un **<nav>** avec deux éléments **<a href>**. Le **<main>** contient une **<ul>** de trois **<li>** (activités) et une **<img>** dotée de son **alt**. Un **<footer>** ferme la page.

*Conclusion.* La page est valide, lisible sans CSS, accessible grâce à l’attribut alt et aux balises sémantiques, et prête à recevoir un style. Si les titres étaient choisis par leur taille, la hiérarchie du document perdrait son sens pour un lecteur d’écran.`,
          },
          questions: [
            ['Quel est le rôle du langage HTML ?', ['Décrire la structure et le sens du contenu', 'Calculer des résultats', 'Définir les couleurs et les polices', 'Interroger une base de données'], 0, 'HTML est un langage de balisage : il structure le contenu ; l’apparence relève de CSS.'],
            ['Quelle balise crée un lien hypertexte ?', ['<link>', '<a href="...">', '<url>', '<href>'], 1, 'L’élément a, avec l’attribut href pour la destination.'],
            ['À quoi sert l’attribut alt d’une image ?', ['À en régler la taille', 'À fournir un texte alternatif', 'À en changer la couleur', 'À la rendre cliquable'], 1, 'Il décrit l’image pour les lecteurs d’écran et s’affiche si elle ne charge pas.'],
            ['Quel est l’élément racine d’une page HTML ?', ['<body>', '<head>', '<html>', '<main>'], 2, 'html contient head et body.'],
            ['Quelle balise crée une liste numérotée ?', ['<ul>', '<ol>', '<li>', '<dl>'], 1, 'ol (ordered list) numérote ; ul affiche des puces.'],
            ['Quelle balise désigne une cellule d’en-tête dans un tableau ?', ['<td>', '<tr>', '<th>', '<thead> uniquement'], 2, 'th pour l’en-tête, td pour une cellule de données.'],
            ['Que déclare <!DOCTYPE html> ?', ['Le titre de la page', 'Que le document suit le standard HTML5', 'La langue de la page', 'La feuille de style'], 1, 'Elle évite le mode de compatibilité du navigateur.'],
            ['À quoi sert <meta charset="UTF-8"> ?', ['À fixer l’encodage des caractères', 'À définir le titre', 'À importer une police', 'À bloquer le copier-coller'], 0, 'Il garantit l’affichage correct des accents et des caractères spéciaux.'],
            ['Combien d’éléments main une page doit-elle contenir ?', ['Au plus un', 'Exactement trois', 'Autant qu’elle a de sections', 'Aucun, il est interdit'], 0, 'main désigne le contenu principal, unique dans la page.'],
            ['Une page doit comporter plusieurs h1 pour être bien référencée.', ['Vrai', 'Faux'], 1, 'On recommande un seul h1 par page ; les sous-titres utilisent h2 à h6.'],
            ['Comment associe-t-on un label à un champ de formulaire ?', ['Par l’attribut for du label égal à l’id du champ', 'En les plaçant à la suite', 'Par l’attribut class identique', 'Par la balise <link>'], 0, 'for référence l’identifiant du champ ; cliquer sur le label active le champ.'],
            ['Quelle balise est un élément vide, sans balise fermante ?', ['<p>', '<br>', '<div>', '<li>'], 1, 'br insère un saut de ligne et ne contient rien.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'CSS et la mise en page',
          axe: 'Développement web — 1re année',
          lecon: {
            titre: 'Styliser et disposer les éléments',
            cours: `**CSS** (Cascading Style Sheets) décrit l’**apparence** d’une page : couleurs, polices, tailles, espacements, disposition. Une règle CSS associe un **sélecteur** (quels éléments ?) et des **déclarations** (propriété et valeur) : **p { color: red }** colore en rouge tous les paragraphes. On place le CSS dans un fichier séparé relié par **<link rel="stylesheet" href="style.css">**, ce qui sépare le fond (HTML) de la forme (CSS).

## Les sélecteurs
| Sélecteur | Cible | Exemple |
| élément | toutes les balises de ce nom | p |
| classe | éléments portant class="menu" | .menu |
| identifiant | l’unique élément portant id="titre" | #titre |
| descendant | éléments situés dans un autre | nav a |
| enfant direct | enfants immédiats | ul > li |
| pseudo-classe | un état | a:hover |

## La cascade et la spécificité
Quand plusieurs règles visent le même élément, la plus **spécifique** l’emporte : **id** (#) plus fort que **classe** (.) plus fort qu’**élément** ; un style **en ligne** (attribut style) passe devant tous. À spécificité égale, la **dernière** règle écrite gagne. Ainsi, avec **p { color: red }**, **.a { color: blue }** et **#b { color: green }**, un paragraphe de classe a et d’identifiant b est **vert**. L’**héritage** transmet certaines propriétés des parents aux enfants : **color** et **font-family** sont héritées, **margin**, **border** et **padding** ne le sont pas.

## Le modèle de boîte
Tout élément est une **boîte**, de l’intérieur vers l’extérieur : le **contenu**, le **padding** (marge intérieure), la **bordure** (border) et la **marge** (margin, extérieure). Par défaut (**box-sizing: content-box**), width et height ne mesurent que le **contenu** : une boîte de width 200px, avec 20px de padding et 5px de bordure de chaque côté, occupe **200 + 2 × 20 + 2 × 5 = 250 px** de large. Avec **box-sizing: border-box**, width inclut padding et bordure : la boîte mesure **200 px**, et c’est le contenu qui rétrécit. De nombreuses feuilles de style adoptent border-box partout.

## Le type d’affichage
- **display: block** : l’élément occupe toute la largeur et passe à la ligne (p, div, h1).
- **display: inline** : il suit le fil du texte, sans largeur ni hauteur réglables (a, span, strong).
- **display: none** : l’élément est **retiré** de la mise en page, sans y laisser de place ; **visibility: hidden** le rend invisible mais **conserve** sa place.

## Flexbox
**display: flex** sur un conteneur dispose ses enfants sur un **axe principal**. **flex-direction** choisit l’axe : row (horizontal, par défaut) ou column (vertical). **justify-content** répartit les éléments sur l’axe principal (center, space-between…), **align-items** sur l’axe secondaire, **gap** fixe l’espace entre eux. Pour centrer un élément dans un conteneur : **display: flex**, **justify-content: center** et **align-items: center**. La **grille** (display: grid) dispose en lignes et colonnes.

## Le positionnement
**position: relative** décale l’élément par rapport à sa place normale ; **position: absolute** le positionne par rapport à son plus proche ancêtre **positionné** (sinon la page) et le sort du flux ; **position: fixed** le fixe par rapport à la fenêtre.

## Unités et responsive
**px** est absolu ; **em** dépend de la taille de police de l’élément ; **rem** dépend de celle de l’élément racine html ; **%** dépend du parent ; **vw** est un centième de la largeur de la fenêtre. Les **media queries** adaptent le style à l’écran : **@media (max-width: 600px) { … }** s’applique quand la fenêtre mesure **au plus** 600 px, typiquement un téléphone. On conçoit souvent en **mobile first**.

> Le CSS est une cascade : de nombreuses règles s’appliquent, et la spécificité arbitre.

!> L’erreur classique : ajouter du padding à une boîte de largeur fixe en content-box et s’étonner qu’elle déborde de son conteneur. Il faut compter padding et bordure, ou passer en border-box.

## Cas pratique
*Situation.* Une carte a width: 200px, padding: 20px, border: 5px solid et margin: 10px. Quelle place prend-elle horizontalement, en content-box puis en border-box ?

*Analyse.* En content-box, la boîte visible mesure 200 + 40 + 10 = 250 px, et avec les marges de 10 px de chaque côté, l’**encombrement** total est de 270 px. En border-box, la boîte visible mesure 200 px et l’encombrement 220 px ; le contenu vaut 200 − 40 − 10 = 150 px.

*Conclusion.* Deux cartes côte à côte de largeur 50 % dans un conteneur de 400 px tiendraient en border-box (deux fois 200 px), mais déborderaient en content-box (deux fois 250 px, soit 500 px). C’est pourquoi on règle box-sizing: border-box sur toute la page.`,
          },
          questions: [
            ['Que cible le sélecteur .menu ?', ['L’élément d’identifiant menu', 'Les éléments de classe menu', 'Les balises <menu>', 'Les enfants directs de menu'], 1, 'Le point désigne une classe, le dièse un identifiant.'],
            ['Que cible le sélecteur #titre ?', ['Les éléments de classe titre', 'L’élément d’identifiant titre', 'Toutes les balises h1', 'Le premier paragraphe'], 1, 'Le dièse cible un identifiant, unique dans la page.'],
            ['Avec p { color: red }, .a { color: blue } et #b { color: green }, quelle couleur prend un paragraphe de classe a et d’identifiant b ?', ['Rouge', 'Bleu', 'Vert', 'Noir'], 2, 'L’identifiant est plus spécifique que la classe, elle-même plus spécifique que l’élément.'],
            ['En box-sizing: content-box, quelle largeur occupe une boîte de width 200px, padding 20px et border 5px (de chaque côté) ?', ['200 px', '225 px', '250 px', '270 px'], 2, '200 + 2 × 20 + 2 × 5 = 250 px, sans compter les marges.'],
            ['Avec box-sizing: border-box et les mêmes valeurs, quelle largeur occupe la boîte ?', ['200 px', '250 px', '240 px', '150 px'], 0, 'width inclut le padding et la bordure : la boîte mesure 200 px.'],
            ['Par rapport à quoi se positionne un élément en position: absolute ?', ['À la fenêtre uniquement', 'À son plus proche ancêtre positionné', 'À son frère précédent', 'À l’élément html toujours'], 1, 'Il se place par rapport au plus proche ancêtre non statique, sinon à la page.'],
            ['Dans un conteneur flex en direction row, quelle propriété répartit les éléments sur l’axe horizontal ?', ['align-items', 'justify-content', 'flex-wrap', 'order'], 1, 'justify-content agit sur l’axe principal, ici l’horizontale.'],
            ['Que change flex-direction: column ?', ['Les éléments passent sur deux colonnes', 'L’axe principal devient vertical', 'Les éléments disparaissent', 'La largeur double'], 1, 'Les éléments sont empilés, et justify-content agit alors sur la verticale.'],
            ['L’unité rem se calcule par rapport à…', ['La largeur de l’écran', 'La taille de police de l’élément racine html', 'L’élément parent', 'La hauteur de la ligne'], 1, 'rem (root em) renvoie à la taille de police de l’élément racine.'],
            ['Quand s’applique @media (max-width: 600px) ?', ['Quand la fenêtre fait au moins 600 px', 'Quand la fenêtre fait au plus 600 px', 'Quand l’écran mesure exactement 600 px', 'Jamais sur mobile'], 1, 'max-width fixe une limite supérieure : l’écran doit mesurer 600 px ou moins.'],
            ['Quelle est la différence entre display: none et visibility: hidden ?', ['Aucune', 'none retire l’élément de la mise en page, hidden garde sa place', 'hidden retire l’élément, none garde sa place', 'none efface le code HTML'], 1, 'Avec display: none, l’élément ne prend plus de place ; avec visibility: hidden, il reste réservé mais invisible.'],
            ['La propriété color d’un parent est héritée par ses enfants.', ['Vrai', 'Faux'], 0, 'color et font-family sont héritées ; margin et padding ne le sont pas.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'JavaScript et le DOM',
          axe: 'Développement web — 1re année',
          lecon: {
            titre: 'Rendre la page interactive',
            cours: `**JavaScript** est le langage de programmation du navigateur : il réagit aux actions de l’utilisateur et modifie la page **sans la recharger**. Il se charge par **<script src="app.js"></script>**, de préférence en fin de **body**, pour que les éléments existent déjà. Le **DOM** (Document Object Model) est la représentation de la page sous forme d’**arbre d’objets** : chaque balise devient un **nœud** que le script peut lire et modifier.

## Variables et types
- **let** déclare une variable modifiable ; **const** une référence **non réaffectable** (un objet ou un tableau const reste modifiable de l’intérieur) ; l’ancien **var** est à éviter.
- Types : **number** (entiers et flottants confondus), **string**, **boolean**, **null**, **undefined** (variable déclarée sans valeur), **object**. L’opérateur **typeof 42** renvoie "number".
- La comparaison **==** convertit les types : 5 == "5" vaut true. La comparaison stricte **===** compare valeur **et** type : 5 === "5" vaut false. On utilise presque toujours **===**.
- Le **+** concatène dès qu’un opérande est une chaîne : **"3" + 4** vaut "34", alors que **"3" - 1** vaut 2 (conversion en nombre).

## Fonctions et tableaux
Une fonction se déclare **function somme(a, b) { return a + b }** ou avec une **fonction fléchée** : **const double = x => x + x**. Les tableaux se manipulent avec des méthodes qui acceptent une fonction :
- **push** ajoute un élément à la fin ;
- **map** applique une fonction à chaque élément et renvoie un **nouveau** tableau : [1, 2, 3].map(x => x + x) donne [2, 4, 6] ;
- **filter** garde les éléments qui vérifient un test : [1, 2, 3, 4].filter(x => x % 2 === 0) donne [2, 4] ;
- **forEach** parcourt sans rien renvoyer.
Les **objets** regroupent des propriétés : **{ nom: "Ana", age: 20 }**, lues avec **p.nom**.

## Accéder au DOM
- **document.getElementById("a")** renvoie l’élément d’identifiant a, ou **null** s’il n’existe pas.
- **document.querySelector(".menu")** renvoie le **premier** élément correspondant à un sélecteur CSS ; **querySelectorAll** les renvoie tous.
- **element.textContent = "Salut"** change le **texte** de l’élément, sans interpréter de balise.
- **element.innerHTML** lit ou écrit du **HTML** ; y insérer du texte fourni par l’utilisateur ouvre la porte à des attaques par injection (XSS), on préfère donc textContent.
- **element.classList.add("actif")** ajoute une classe CSS ; **element.setAttribute("href", "…")** règle un attribut ; **element.style.color = "red"** règle un style.
- **document.createElement("li")**, puis **appendChild**, crée et insère un nouveau nœud.

## Les événements
Un **événement** (clic, saisie, envoi de formulaire, touche, chargement) déclenche une fonction écrite par le développeur. On l’associe avec **addEventListener("click", fonction)** : la fonction s’exécute à **chaque** clic, et l’objet événement passé en argument donne des détails (**event.target**, **event.preventDefault()** pour empêcher l’envoi d’un formulaire). JavaScript est ainsi **événementiel** : le script prépare des réactions, puis attend.

## Déboguer
**console.log(x)** affiche une valeur dans la console des outils de développement du navigateur (touche F12), qui signale aussi les erreurs et permet d’inspecter le DOM.

> Le DOM est la passerelle : HTML crée l’arbre, CSS le décore, JavaScript le modifie en réponse aux événements.

!> L’erreur classique : appeler getElementById avant que l’élément n’existe, ou avec un identifiant mal orthographié. Le résultat est null, et la ligne suivante échoue avec une erreur sur null.

## Cas pratique
*Situation.* Une page contient un bouton d’identifiant bouton et un élément span d’identifiant affichage, qui montre 0. Faire compter les clics.

*Analyse.* Le script récupère les deux éléments : **const bouton = document.getElementById("bouton")**, puis **const affichage = document.getElementById("affichage")**. Il déclare **let n = 0**. Il attache **bouton.addEventListener("click", () => { n++ ; affichage.textContent = n })**. À chaque clic, l’opérateur ++ augmente n de 1, et le texte du span est remplacé par la nouvelle valeur. Le compteur n doit être un let, car const interdirait sa modification.

*Conclusion.* Après trois clics, le span affiche **3**. Le programme ne s’exécute pas d’un bloc : il attend les clics, et chaque clic exécute la fonction. Le HTML contient seulement la structure, le script apporte tout le comportement.`,
          },
          questions: [
            ['Quelle déclaration interdit de réaffecter la variable ?', ['let', 'var', 'const', 'function'], 2, 'const lie un nom à une valeur de façon non réaffectable.'],
            ['Que renvoie typeof 42 ?', ['"integer"', '"number"', '"int"', '"float"'], 1, 'JavaScript ne distingue pas entiers et flottants : le type est number.'],
            ['Que vaut 5 === "5" ?', ['true', 'false', 'undefined', 'Une erreur'], 1, 'L’opérateur === compare valeur et type : number et string diffèrent.'],
            ['Que vaut "3" + 4 en JavaScript ?', ['7', '"34"', '"7"', 'NaN'], 1, 'Le + concatène dès qu’un opérande est une chaîne : "34".'],
            ['Que renvoie [1, 2, 3].map(x => 2 * x) ?', ['6', '[2, 4, 6]', '[1, 2, 3]', 'undefined'], 1, 'map applique la fonction à chaque élément et renvoie un nouveau tableau.'],
            ['Que renvoie [1, 2, 3, 4].filter(x => x % 2 === 0) ?', ['[1, 3]', '[2, 4]', '[true, false]', '[0, 1]'], 1, 'filter conserve les éléments pour lesquels le test est vrai : les pairs.'],
            ['Que renvoie document.getElementById("a") si aucun élément n’a cet identifiant ?', ['undefined', 'Une chaîne vide', 'null', 'Une exception'], 2, 'La méthode renvoie null quand aucun élément ne correspond.'],
            ['Pourquoi préférer textContent à innerHTML pour afficher un texte saisi par l’utilisateur ?', ['textContent est plus rapide à écrire', 'innerHTML interprète les balises, ce qui expose à l’injection de code (XSS)', 'innerHTML ne marche pas sur mobile', 'textContent met le texte en gras'], 1, 'Un texte contenant des balises script ou HTML serait exécuté ou interprété avec innerHTML.'],
            ['Que fait bouton.addEventListener("click", f) ?', ['Exécute f immédiatement', 'Exécute f à chaque clic sur le bouton', 'Exécute f une seule fois au chargement', 'Supprime le bouton'], 1, 'La fonction est associée à l’événement et s’exécute à chaque clic.'],
            ['Un compteur n vaut 0, et la fonction du clic fait n++. Que vaut n après 3 clics ?', ['0', '1', '3', '6'], 2, 'Chaque clic ajoute 1 : 3 au bout de trois clics.'],
            ['Que vaut une variable déclarée par let x sans valeur ?', ['0', 'null', 'undefined', '""'], 2, 'Sans initialisation, une variable vaut undefined.'],
            ['JavaScript peut modifier la page affichée sans la recharger.', ['Vrai', 'Faux'], 0, 'En modifiant le DOM, le script met l’affichage à jour immédiatement.'],
          ],
        },
      ],
    },
  ],
}

// Fait tourner la place de la bonne réponse (QCM à 4 options) pour qu’elle ne soit
// pas toujours au même rang. Recopiée telle quelle de sup-droit-civil-l1.mjs.
const melange = (module) => ({
  ...module,
  blocs: module.blocs.map((bloc) => ({
    ...bloc,
    chapitres: bloc.chapitres.map((ch, c) => ({
      ...ch,
      questions: ch.questions.map(([texte, options, bonne, explication, cle], j) => {
        if (options.length !== 4) return [texte, options, bonne, explication, cle].filter((x) => x !== undefined)
        const decalage = (j * 3 + c) % 4
        const tourne = options.map((_, i) => options[(i - decalage + 4) % 4])
        const q = [texte, tourne, (bonne + decalage) % 4, explication]
        if (cle !== undefined) q.push(cle)
        return q
      }),
    })),
  })),
})

export default melange(brut)
