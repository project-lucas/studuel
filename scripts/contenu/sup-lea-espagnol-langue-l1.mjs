// ESPAGNOL : LANGUE ET TRADUCTION — L1 LEA (licence LEA anglais-espagnol, 1re année).
// Matière `lea-espagnol-langue`, classe « L1 lea ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-espagnol-langue',
  nom: 'Espagnol : langue et traduction',

  titreMigration: 'ESPAGNOL LANGUE ET TRADUCTION L1 LEA — INDICATIF, SER ET ESTAR, VERSION, THÈME (4 chapitres)',

  motif: `Contenu de la matière lea-espagnol-langue de la licence LEA anglais-espagnol,
première année (classe « L1 lea »).

Quatre chapitres : les temps de l’indicatif ; ser et estar ; la version espagnole ; le thème
espagnol. Chaque chapitre : une leçon rédigée au niveau L1, terminée par un cas pratique résolu,
et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Les temps de l’indicatif',
          axe: 'Espagnol : langue et traduction — 1re année',
          lecon: {
            titre: 'Présent, passés et futur : choisir entre indefinido, imperfecto et perfecto',
            cours: `L’**indicatif** est le mode du réel : il présente les faits comme certains. L’espagnol possède plusieurs temps du passé que le français rend parfois par le seul passé composé. Le choix se fait selon le **point de vue** : action terminée et délimitée, action en cours ou habituelle, résultat lié au présent.

## Le présent (presente)
Les trois groupes : **-ar** (*hablar* : hablo, hablas, habla, hablamos, habláis, hablan), **-er** (*comer* : como, comes…) et **-ir** (*vivir* : vivo, vives…). Nombreux verbes irréguliers :
- **diphtongaison** : e devient ie (*pensar* : pienso, *querer* : quiero), o devient ue (*poder* : puedo, *volver* : vuelvo), u devient ue (*jugar* : juego) ;
- **affaiblissement** e devient i (*pedir* : pido, *seguir* : sigo) ;
- **première personne irrégulière** : *tener* tengo, *hacer* hago, *salir* salgo, *poner* pongo, *conocer* conozco, *saber* sé, *ir* voy, *ser* soy.
Le présent s’emploie aussi avec **ir a + infinitif** pour le futur proche : *Voy a firmar el contrato* (Je vais signer le contrat).

## Le pretérito indefinido
Il exprime une action **terminée** dans le passé, située dans un cadre de temps clos (*ayer, el año pasado, en 2020*). Terminaisons des verbes réguliers : -ar : é, aste, ó, amos, asteis, aron ; -er/-ir : í, iste, ió, imos, isteis, ieron. Principaux irréguliers : *ser/ir* fui, fuiste, fue… ; *tener* tuve ; *estar* estuve ; *hacer* hice, hizo ; *decir* dije ; *poner* puse ; *poder* pude ; *querer* quise ; *venir* vine ; *dar* di ; *ver* vi. *Ayer firmamos el contrato.*

## Le pretérito imperfecto
Il décrit une action **en cours, habituelle ou un décor** dans le passé. Terminaisons : -ar : aba, abas, aba, ábamos, abais, aban ; -er/-ir : ía, ías, ía, íamos, íais, ían. Trois irréguliers seulement : **ser** (era), **ir** (iba), **ver** (veía). *Cuando era niño, vivía en Madrid.* (Quand j’étais enfant, je vivais à Madrid.)

## Le pretérito perfecto
Formé avec **haber** au présent (he, has, ha, hemos, habéis, han) et le participe passé (-ado, -ido). Il exprime une action passée **reliée au présent** : le temps n’est pas fini (*hoy, esta semana, este año, ya, todavía no, nunca*). *Esta mañana he enviado el informe.* Participes irréguliers : hecho, dicho, puesto, visto, escrito, abierto, vuelto, roto.

## Comparaison
| Temps | Valeur | Repères | Exemple |
| Indefinido | Action terminée, délimitée | ayer, anoche, en 2019 | *Ayer compré un coche.* |
| Imperfecto | Habitude, décor, action en cours | siempre, cada día, mientras | *Compraba pan cada día.* |
| Perfecto | Passé relié au présent | hoy, este año, ya | *Hoy he comprado pan.* |

## Le pluscuamperfecto et le futur
- **Pluscuamperfecto** (había + participe) : antériorité dans le passé. *Cuando llegué, la reunión ya había empezado.*
- **Futur simple** : infinitif + é, ás, á, emos, éis, án. Irréguliers : *tener* tendré, *hacer* haré, *decir* diré, *poder* podré, *saber* sabré, *salir* saldré, *venir* vendré, *poner* pondré, *querer* querré.
- **Conditionnel** : infinitif + ía, ías, ía, íamos, íais, ían, avec les mêmes radicaux irréguliers.
Le futur sert aussi à exprimer la **conjecture** : *Serán las ocho.* (Il doit être huit heures.)

## Cas pratique
*Consigne.* Traduire en espagnol : « Hier, quand le client est arrivé, nous discutions du prix. Cette semaine, nous avons déjà envoyé trois offres. Demain, je le contacterai. »

*Corrigé commenté.* « Ayer, cuando llegó el cliente, discutíamos el precio. » : *ayer* est clos, donc indefinido (*llegó*) pour l’événement ponctuel, et imperfecto (*discutíamos*) pour l’action en cours. « Esta semana ya hemos enviado tres ofertas. » : *esta semana* est une période non terminée, donc perfecto. « Mañana lo contactaré. » : futur simple.

*Bilan.* Trois questions : le cadre temporel est-il clos ? l’action est-elle en cours ou habituelle ? a-t-elle un lien avec le présent ?`,
          },
          questions: [
            ['Quel temps convient : « Ayer ... un informe. » (escribir, nous)', ['escribimos', 'hemos escrito', 'escribíamos', 'escribiremos'], 0, 'Ayer est un cadre clos : pretérito indefinido.'],
            ['Quel temps convient : « Esta semana ... mucho. » (trabajar, nous)', ['trabajamos', 'hemos trabajado', 'trabajábamos', 'trabajaremos'], 1, 'Esta semana n’est pas terminée : pretérito perfecto.'],
            ['Quelle forme convient : « Cuando ... niño, vivía en Madrid. »', ['fui', 'era', 'he sido', 'seré'], 1, 'Il s’agit d’un état dans le passé : imperfecto de ser.'],
            ['Quelle est la forme d’indefinido de hacer à la 3e personne du singulier ?', ['hacío', 'hizo', 'hació', 'hacía'], 1, 'Hacer fait hice, hiciste, hizo.'],
            ['Quel est le participe passé de escribir ?', ['escribido', 'escrito', 'escribado', 'escrido'], 1, 'Escrito est un participe irrégulier.'],
            ['Quel est le futur de tener à la 1re personne du singulier ?', ['teneré', 'tendré', 'tenderé', 'tenaré'], 1, 'Tener a un radical irrégulier : tendré.'],
            ['Que signifie « Serán las ocho » ?', ['Il y aura huit personnes', 'Il doit être huit heures', 'Ils seront huit', 'Ce sera à huit heures précises'], 1, 'Le futur exprime ici la conjecture.'],
            ['Quelle forme convient : « Cuando llegué, la reunión ya ... »', ['empezaba', 'había empezado', 'empezó', 'ha empezado'], 1, 'Action antérieure à une autre action passée : pluscuamperfecto.'],
            ['« Pienso en el proyecto » : pourquoi pienso ?', ['Verbe régulier', 'Diphtongaison e → ie', 'Affaiblissement e → i', 'Première personne irrégulière'], 1, 'Pensar fait pienso : e devient ie à la tonique.'],
            ['Quelle est la 1re personne du présent de conocer ?', ['conoco', 'conozco', 'conoso', 'conuezco'], 1, 'Conocer prend -zco : conozco.'],
            ['L’imperfecto sert à présenter une action terminée et délimitée dans un cadre clos.', ['Vrai', 'Faux'], 1, 'Cette valeur est celle de l’indefinido ; l’imperfecto exprime l’habitude, le décor ou l’action en cours.'],
            ['Quelle forme convient : « Cada verano, ... a la playa. » (ir, nous, habitude passée)', ['fuimos', 'íbamos', 'hemos ido', 'iremos'], 1, 'Une habitude dans le passé se rend par l’imperfecto : íbamos.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Ser et estar',
          axe: 'Espagnol : langue et traduction — 1re année',
          lecon: {
            titre: 'Deux verbes pour « être » : essence ou état, identité ou situation',
            cours: `L’espagnol possède deux verbes pour traduire le verbe français « être » : **ser** et **estar**. Le choix n’est pas arbitraire : il repose sur la façon dont le locuteur présente la réalité.

## Ser : ce qui définit
**Ser** exprime ce qui **identifie** ou **définit** le sujet : son essence, sa nature, ses caractéristiques considérées comme stables.
- **Identité, profession** : *Soy Marta. Es ingeniero.*
- **Origine, nationalité** : *Somos de Lima. Es peruana.*
- **Matière, appartenance** : *La mesa es de madera. El coche es de mi padre.*
- **Heure, date, jour** : *Son las tres. Hoy es lunes.*
- **Caractère ou caractéristique habituelle** : *Es muy trabajador. La empresa es grande.*
- **Lieu d’un événement** : *La reunión es en la sala 3.*
- **Passif** : *El contrato fue firmado por el director.*
- **Prix** (avec *ser* ou *costar*) : *¿Cuánto es?* (C’est combien ?)

## Estar : ce qui se trouve
**Estar** exprime un **état** ou une **situation** : où se trouve quelqu’un ou quelque chose, comment il va maintenant.
- **Situation dans l’espace** (sauf un événement) : *El banco está en la calle Mayor.*
- **État temporaire** : *Estoy cansado. La tienda está cerrada.*
- **Action en cours** avec le gérondif : *Estamos negociando el precio.*
- **Résultat d’une action** (estar + participe) : *La puerta está abierta.*
- **Date précise** (variante possible) : *Estamos a 12 de marzo.*

## Hay ou está ?
**Hay** (de *haber*) introduit un élément **non défini** : *Hay un banco en la calle.* **Está/están** situe un élément **défini** (déterminé par un article défini, un possessif ou un nom propre) : *El banco está en la calle. Mi oficina está en el segundo piso.*

## Les adjectifs qui changent de sens
Certains adjectifs prennent un sens différent avec ser ou estar.
| Adjectif | Avec ser | Avec estar |
| listo | intelligent, vif | prêt |
| aburrido | ennuyeux | s’ennuyer |
| malo | méchant, mauvais | malade |
| bueno | bon (de nature) | en bonne santé, bon au goût |
| rico | riche | délicieux |
| verde | de couleur verte | pas mûr |
| seguro | sûr (sans danger) | certain |
| abierto | ouvert (d’esprit) | ouvert (porte, magasin) |

*Mi jefe es listo.* (Mon chef est intelligent.) *Ya estoy listo.* (Je suis prêt.) *El profesor es aburrido.* (Le professeur est ennuyeux.) *Estoy aburrido.* (Je m’ennuie.)

## Pièges de traduction
- « Je suis fatigué » : *Estoy cansado* (état). « Il est avocat » : *Es abogado* (profession, sans article).
- « La conférence est à 10 h dans la salle 2 » : *La conferencia es a las diez en la sala 2* (événement, donc ser).
- « Cette soupe est froide » : *Esta sopa está fría* (état actuel). *Es fría* serait étrange.
- Pour exprimer une **opinion** sur une chose goûtée ou vue sur le moment, estar : *¡Qué bueno está este café!*

## Cas pratique
*Consigne.* Choisir ser ou estar, et justifier : « Mi hermano ___ médico. ___ en Barcelona desde enero. Hoy ___ muy cansado porque ___ trabajando mucho. La clínica ___ en el centro y ___ abierta hasta las nueve. »

*Corrigé commenté.* « Mi hermano **es** médico » : profession, identité. « **Está** en Barcelona desde enero » : situation dans l’espace. « Hoy **está** muy cansado » : état temporaire. « porque **está** trabajando mucho » : estar + gérondif. « La clínica **está** en el centro » : situation d’un lieu défini ; « y **está** abierta hasta las nueve » : état résultant, donc estar.

*Bilan.* Ser pour **définir** ou **classer** (qui, quoi, d’où, de quoi, quand), estar pour **situer** ou décrire un **état** (où, comment).`,
          },
          questions: [
            ['Quelle phrase est correcte pour dire « Il est avocat » ?', ['Está abogado.', 'Es abogado.', 'Hay abogado.', 'Tiene abogado.'], 1, 'Une profession se dit avec ser, sans article.'],
            ['Complétez : « Mi oficina ... en el segundo piso. »', ['es', 'está', 'hay', 'son'], 1, 'Situation d’un élément défini dans l’espace : estar.'],
            ['Complétez : « ... un banco cerca de aquí. »', ['Es', 'Está', 'Hay', 'Son'], 2, 'Hay introduit un élément non défini.'],
            ['Complétez : « Hoy ... lunes. »', ['es', 'está', 'hay', 'somos'], 0, 'Le jour de la semaine se dit avec ser.'],
            ['Complétez : « La reunión ... en la sala 3. »', ['es', 'está', 'hay', 'son'], 0, 'Le lieu d’un événement se dit avec ser.'],
            ['Que signifie « Estoy aburrido » ?', ['Je suis ennuyeux', 'Je m’ennuie', 'Je suis fatigué', 'Je suis prêt'], 1, 'Estar aburrido signifie s’ennuyer ; ser aburrido, être ennuyeux.'],
            ['Que signifie « Mi jefe es listo » ?', ['Mon chef est prêt', 'Mon chef est intelligent', 'Mon chef est malade', 'Mon chef est en retard'], 1, 'Ser listo signifie être intelligent ; estar listo, être prêt.'],
            ['Quelle phrase exprime « Cette soupe est froide » (état actuel) ?', ['Esta sopa es fría.', 'Esta sopa está fría.', 'Esta sopa hay fría.', 'Esta sopa tiene fría.'], 1, 'Un état actuel et temporaire se dit avec estar.'],
            ['Complétez : « Nosotros ... negociando el contrato. »', ['somos', 'estamos', 'hay', 'seremos'], 1, 'Estar + gérondif exprime l’action en cours.'],
            ['« El contrato es firmado por el director » exprime…', ['Un état', 'Une habitude', 'Un passif avec ser', 'Une conjecture'], 2, 'Le passif se forme avec ser + participe passé ; fue firmado est plus usuel au passé.'],
            ['« Es verde » et « Está verde » signifient la même chose.', ['Vrai', 'Faux'], 1, 'Es verde : de couleur verte ; está verde : pas mûr.'],
            ['Complétez : « Somos ... Lima. » (origine)', ['en', 'de', 'a', 'por'], 1, 'L’origine se construit avec ser de : Somos de Lima.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La version espagnole',
          axe: 'Espagnol : langue et traduction — 1re année',
          lecon: {
            titre: 'Traduire de l’espagnol vers le français : sens, faux amis et tournures',
            cours: `La **version espagnole** consiste à traduire un texte espagnol vers le **français**. L’espagnol et le français sont des langues voisines, ce qui crée l’illusion que le mot à mot suffit. En réalité, les **faux amis** et les **structures sans équivalent** exigent la même rigueur qu’en anglais.

## Les faux amis
| Mot espagnol | Sens réel | Ne pas confondre avec |
| embarazada | enceinte | embarrassée (= avergonzada) |
| librería | librairie | bibliothèque (= biblioteca) |
| constipado | enrhumé | constipé (= estreñido) |
| asistir a | assister à | assister quelqu’un (= ayudar) |
| éxito | succès | issue (= salida) |
| ropa | vêtements | robe (= vestido) |
| carpeta | dossier, chemise | carpette |
| actual | actuel, présent | réel (= real) |
| largo | long | large (= ancho) |
| un cargo | un poste, une fonction | une charge |
| colegio | école | collège |

*Ha tenido mucho éxito en su cargo.* : « Il a eu beaucoup de succès à son poste. » *Estoy constipado* : « Je suis enrhumé ».

## Les tournures verbales sans équivalent
- **acabar de + infinitif** : « venir de ». *Acabo de llegar* : « Je viens d’arriver ».
- **volver a + infinitif** : refaire. *Volvió a llamar* : « Il a rappelé ».
- **dejar de + infinitif** : cesser de. *Dejó de fumar* : « Il a arrêté de fumer ».
- **llevar + durée + gérondif** : « cela fait… que ». *Llevo tres años trabajando aquí* : « Cela fait trois ans que je travaille ici ».
- **tardar en** : mettre du temps à. *Tardó una hora en llegar.*
- **echar de menos** : manquer (à quelqu’un). *Te echo de menos* : « Tu me manques ».
- **ir + gérondif** : progression. *Va mejorando* : « Il s’améliore peu à peu ».

## Les pièges grammaticaux
- **Le *se* a plusieurs valeurs** : *se* réfléchi (*se lava*), pronom de substitution à *le/les* devant *lo/la* (*se lo dije* : « je le lui ai dit »), *se* impersonnel ou passif (*Se habla español* : « On parle espagnol »).
- **Le gérondif** peut exprimer la manière ou la cause : *Trabajando mucho, aprobó* : « En travaillant beaucoup, il a réussi ».
- **Le subjonctif** apparaît après les verbes de volonté, de doute, d’émotion : *Quiero que vengas* : « Je veux que tu viennes ».
- **L’ordre des mots** est plus libre qu’en français, surtout avec le sujet postposé : *Llegó el director* : « Le directeur est arrivé ».
- **Le *a* personnel** précède un complément d’objet direct de personne : *Veo a María*. Il ne se traduit pas.

## Connecteurs fréquents
*sin embargo* (cependant), *por lo tanto* (par conséquent), *aunque* (bien que, même si), *así que* (donc), *ya que* (puisque), *todavía* (encore).

## Cas pratique
*Texte à traduire.* « Acabo de enterarme de que la librería de la calle Mayor ha cerrado. Llevaba tres años perdiendo clientes, sin embargo nadie esperaba que cerrara tan pronto. »

*Traduction brute et défauts.* « Je finis de me rendre compte que la bibliothèque de la rue Mayor a fermé. Elle portait trois ans à perdre des clients, cependant personne n’attendait qu’elle ferme si tôt. » *Acabar de* et *llevar + gérondif* sont calqués, et *librería* est un faux ami.

*Version corrigée.* « Je viens d’apprendre que la librairie de la rue Mayor a fermé. Cela faisait trois ans qu’elle perdait des clients ; pourtant, personne ne s’attendait à ce qu’elle ferme si tôt. » On note aussi la nuance de *esperaba que cerrara* (subjonctif de l’imparfait).

*Bilan.* En version, on repère d’abord les tournures idiomatiques et les faux amis, puis on rédige un français naturel plutôt que fidèle à chaque mot.`,
          },
          questions: [
            ['« Estoy embarazada » signifie…', ['Je suis embarrassée', 'Je suis enceinte', 'Je suis fatiguée', 'Je suis occupée'], 1, 'Embarazada = enceinte ; embarrassée se dit avergonzada.'],
            ['« Una librería » est…', ['Une bibliothèque', 'Une librairie', 'Une imprimerie', 'Un livre'], 1, 'La bibliothèque se dit biblioteca.'],
            ['« Estoy constipado » signifie…', ['Je suis constipé', 'Je suis enrhumé', 'Je suis fatigué', 'Je suis malade du ventre'], 1, 'Constipado = enrhumé ; constipé se dit estreñido.'],
            ['« Acabo de llegar » se traduit par…', ['J’achève d’arriver', 'Je viens d’arriver', 'Je vais arriver', 'Je suis arrivé tard'], 1, 'Acabar de + infinitif = venir de.'],
            ['« Volvió a llamar » signifie…', ['Il est revenu appeler', 'Il a rappelé', 'Il a cessé d’appeler', 'Il a refusé d’appeler'], 1, 'Volver a + infinitif = refaire, recommencer.'],
            ['« Llevo tres años trabajando aquí » signifie…', ['Je porte trois ans de travail', 'Cela fait trois ans que je travaille ici', 'Je vais travailler trois ans ici', 'J’ai travaillé trois ans ici puis je suis parti'], 1, 'Llevar + durée + gérondif exprime une durée en cours.'],
            ['« Te echo de menos » signifie…', ['Je te jette moins', 'Tu me manques', 'Je te vois moins', 'Je te manque'], 1, 'Echar de menos = manquer à quelqu’un (l’objet de la nostalgie est le complément).'],
            ['« Se lo dije » signifie…', ['Je me le suis dit', 'Je le lui ai dit', 'Il se l’est dit', 'On le dit'], 1, 'Se remplace le devant lo : le lui.'],
            ['Dans « Veo a María », le « a » doit être traduit.', ['Vrai', 'Faux'], 1, 'Le a personnel n’a pas d’équivalent : « Je vois Marie ».'],
            ['« Un colegio » est…', ['Un collège uniquement', 'Une école', 'Une faculté', 'Une bibliothèque'], 1, 'Colegio désigne une école (collège au sens large).'],
            ['« Sin embargo » se traduit par…', ['Sans embargo', 'Cependant', 'Par conséquent', 'Puisque'], 1, 'Sin embargo est un connecteur d’opposition.'],
            ['« Se habla español » signifie…', ['Il se parle espagnol', 'On parle espagnol', 'Il parle espagnol à soi-même', 'Il apprend l’espagnol'], 1, 'Se impersonnel ou passif : « On parle espagnol ».'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Le thème espagnol',
          axe: 'Espagnol : langue et traduction — 1re année',
          lecon: {
            titre: 'Du français à l’espagnol : prépositions, a personnel, pronoms, subjonctif',
            cours: `Le **thème espagnol** consiste à traduire un texte français vers l’espagnol. Il demande de maîtriser des points de grammaire sans équivalent exact en français : le **a personnel**, le **subjonctif**, les **pronoms** et les **prépositions**. Il faut aussi penser à la **ponctuation** propre à l’espagnol : *¿Cómo estás?* *¡Qué bien!* (le point d’interrogation et le point d’exclamation s’ouvrent à l’envers au début de la phrase).

## Le a personnel
Quand le complément d’objet direct est une **personne** (ou un animal familier), il est précédé de **a**. *Veo a Marta.* (Je vois Marta.) *Busco a mi hermano.* Mais : *Busco un hotel.* (objet non personne.)

## Les prépositions qui diffèrent du français
| Français | Espagnol |
| penser à quelqu’un | pensar en alguien |
| rêver de | soñar con |
| dépendre de | depender de |
| aller à | ir a |
| se marier avec | casarse con |
| s’habituer à | acostumbrarse a |
| s’occuper de | ocuparse de |

## Les expressions de temps
- « Depuis trois ans » : **desde hace tres años** (durée) ou **desde 2021** (point de départ). *Trabajo aquí desde hace tres años.*
- « Il y a trois ans » : **hace tres años** (avec un temps du passé). *Llegué hace tres años.*
- « Je viens de… » : **acabar de + infinitif**. *Acabo de terminar.*
- « En train de » : **estar + gérondif**. *Estoy escribiendo.*

## Le subjonctif
Après « quand » pour le **futur**, l’espagnol emploie le **subjonctif** : *Cuando llegues, llámame.* (Quand tu arriveras, appelle-moi.) Le subjonctif s’emploie aussi après les verbes de volonté (*Quiero que vengas*), de sentiment (*Me alegro de que estés aquí*) et les tournures impersonnelles (*Es necesario que firmes*). « Il faut que » se rend souvent par **hace falta que** ou **es necesario que**.

## « Falloir », « on », « les gens »
- « Il faut + infinitif » : **hay que + infinitif** (obligation générale), ou **tener que** (obligation personnelle). *Hay que firmar aquí.* *Tengo que irme.*
- « On » : **se** + verbe à la 3e personne (*Se vende coche*), **uno**, ou la 3e personne du pluriel (*Dicen que va a llover*).
- **La gente** est singulier en espagnol : *La gente es amable.*

## Les pronoms
Le complément d’objet indirect se place avant le verbe ou après l’infinitif et le gérondif. *Le doy el informe.* *Voy a dárselo.* Devant lo/la/los/las, *le/les* devient **se** : *Se lo di* (Je le lui ai donné). **Gustar** fonctionne à l’inverse du français : le sujet est la chose qui plaît. *Me gustan los coches.* (J’aime les voitures, littéralement « les voitures me plaisent ».)

## Majuscules et orthographe
Les **jours, les mois, les langues et les nationalités** s’écrivent avec une minuscule : *el lunes, en marzo, hablo español, es francés*. Les accents écrits sont obligatoires : *también, inglés, estás*.

## Cas pratique
*Texte à traduire.* « Il faut que nous signions le contrat. Depuis hier, je cherche mon avocat, mais je viens d’apprendre qu’il est en train de voyager. Quand il rentrera, je lui donnerai le dossier. »

*Version proposée.* « Hace falta que firmemos el contrato. Desde ayer busco a mi abogado, pero acabo de enterarme de que está viajando. Cuando vuelva, le daré el expediente. »

*Commentaire.* *Hace falta que* appelle le subjonctif (*firmemos*) ; *busco a mi abogado* : a personnel ; *acabo de* traduit « je viens de » ; *está viajando* : estar + gérondif ; *cuando vuelva* : subjonctif après *cuando* pour le futur. On évite de calquer *il faut que* par *es falta que*.

*Bilan.* En thème, on vérifie systématiquement le a personnel, le subjonctif, les prépositions et la ponctuation.`,
          },
          questions: [
            ['Quelle phrase est correcte ?', ['Veo Marta.', 'Veo a Marta.', 'Veo de Marta.', 'Veo en Marta.'], 1, 'Le complément d’objet direct de personne se construit avec a.'],
            ['Comment dit-on « Je cherche un hôtel » ?', ['Busco a un hotel.', 'Busco un hotel.', 'Busco de un hotel.', 'Busco en un hotel.'], 1, 'Un objet inanimé n’a pas de a personnel.'],
            ['« Penser à quelqu’un » se dit…', ['pensar a alguien', 'pensar en alguien', 'pensar de alguien', 'pensar con alguien'], 1, 'Pensar en : la préposition diffère du français.'],
            ['« Rêver de » se dit…', ['soñar de', 'soñar con', 'soñar a', 'soñar por'], 1, 'Soñar con quelque chose.'],
            ['Comment dit-on « Je travaille ici depuis trois ans » ?', ['Trabajo aquí desde tres años.', 'Trabajo aquí desde hace tres años.', 'Trabajo aquí hace tres años.', 'Trabajo aquí por tres años.'], 1, 'Desde hace + durée.'],
            ['Quelle forme convient : « Cuando ... (llegar, tú), llámame. »', ['llegas', 'llegues', 'llegarás', 'llegaste'], 1, 'Après cuando pour le futur, subjonctif présent.'],
            ['Que se traduit par « hay que + infinitif » ?', ['Une obligation générale', 'Un souhait', 'Une habitude', 'Un doute'], 0, 'Hay que + infinitif : « il faut ».'],
            ['Comment dit-on « Je le lui ai donné » (le = el informe) ?', ['Le lo di.', 'Se lo di.', 'Lo le di.', 'Se le di.'], 1, 'Devant lo, le devient se.'],
            ['« Me gustan los coches » signifie…', ['Je plais aux voitures', 'J’aime les voitures', 'Les voitures m’aiment bien', 'Je les ai gagnées'], 1, 'Gustar : la chose qui plaît est le sujet grammatical.'],
            ['« La gente » est un nom pluriel en espagnol.', ['Vrai', 'Faux'], 1, 'On dit la gente es amable, avec un verbe singulier.'],
            ['Quelle écriture est correcte ?', ['Hablo Español los Lunes.', 'Hablo español los lunes.', 'hablo Español los lunes.', 'Hablo español los Lunes.'], 1, 'Les langues et les jours prennent une minuscule.'],
            ['Quelle ponctuation est correcte ?', ['Cómo estás?', '¿Cómo estás?', '¿Cómo estás.', 'Cómo estás¿'], 1, 'Le point d’interrogation s’ouvre à l’envers en début de phrase.'],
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
