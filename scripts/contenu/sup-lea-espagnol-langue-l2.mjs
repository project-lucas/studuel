// ESPAGNOL : LANGUE ET TRADUCTION — L2 LEA (licence LEA anglais-espagnol, 2e année).
// Matière `lea-espagnol-langue`, classe « L2 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-espagnol-langue',
  nom: 'Espagnol : langue et traduction',

  titreMigration: 'ESPAGNOL LANGUE ET TRADUCTION L2 LEA — SUBJONCTIF, TOURNURES AFFECTIVES ET OBLIGATION, PRESSE ÉCONOMIQUE (3 chapitres)',

  motif: `Contenu de la matière lea-espagnol-langue de la licence LEA anglais-espagnol,
deuxième année (classe « L2 lea »).

Trois chapitres : le subjonctif et la concordance des temps ; les tournures affectives et l’obligation ;
la traduction de presse économique. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un
cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le subjonctif et la concordance des temps',
          axe: 'Espagnol : langue et traduction — 2e année',
          lecon: {
            titre: 'Le subjonctif espagnol : formes, emplois et concordance',
            cours: `Le **subjonctif** (*el subjuntivo*) est un mode très vivant en espagnol : il exprime ce qui n’est pas posé comme un fait certain (désir, doute, émotion, hypothèse, but). Il est plus fréquent qu’en français et il se maîtrise par des règles de déclenchement précises.

## Formes du présent du subjonctif
On part de la première personne du présent de l’indicatif et on **inverse la voyelle** : les verbes en **-ar** prennent les terminaisons en **e**, ceux en **-er / -ir** en **a**.
| Verbe | Indicatif (yo) | Subjonctif présent |
| hablar | hablo | hable, hables, hable, hablemos, habléis, hablen |
| comer | como | coma, comas, coma, comamos, comáis, coman |
| vivir | vivo | viva, vivas, viva, vivamos, viváis, vivan |
| tener | tengo | tenga, tengas, tenga... |
| pedir | pido | pida, pidas, pida, pidamos... |
Six verbes ont une forme irrégulière : **ser** (sea), **estar** (esté), **ir** (vaya), **saber** (sepa), **haber** (haya), **dar** (dé). Les verbes à diphtongaison (*pensar : piense, poder : pueda*) la gardent aux trois premières personnes et à la troisième du pluriel ; les verbes en **-ir** comme *dormir* ont *durmamos* à la première personne du pluriel.

## Déclencheurs principaux
- **Volonté, ordre, conseil** : *Quiero que vengas.* *Te aconsejo que leas el contrato.*
- **Émotion, appréciation** : *Me alegro de que estés aquí.* *Es una pena que no pueda venir.*
- **Doute, négation de la certitude** : *No creo que sea verdad.* Mais *Creo que es verdad* (indicatif).
- **Expressions impersonnelles** : *Es necesario que firmes hoy.* *Es posible que llueva.* Avec *es verdad que, es cierto que*, on emploie l’indicatif.
- **Proposition de temps tournée vers le futur** : *Cuando llegue, te llamaré.* (Quand il arrivera, je t’appellerai.) Au passé ou pour une habitude, on emploie l’indicatif : *Cuando llegó, me llamó.*
- **But** : *Lo explico para que lo entiendas.*
- **Concession** : *Aunque llueva, saldremos* (même s’il pleut, hypothétique) ; *Aunque llueve, salimos* (fait certain).
- **Antécédent inconnu ou inexistant** : *Busco un empleado que hable inglés* (un qui n’existe peut-être pas) ; *Conozco a un empleado que habla inglés* (il existe).
- **Souhait** : *¡Ojalá gane el equipo!* (Pourvu que l’équipe gagne !) ; *quizá(s), tal vez* se construisent avec le subjonctif quand le doute est fort.

Quand le sujet est **le même**, on emploie l’infinitif : *Quiero ir* mais *Quiero que tú vayas*.

## L’imparfait du subjonctif
On part de la **troisième personne du pluriel du prétérit** et on remplace *-ron* par la terminaison **-ra** (ou *-se*) : *hablaron : hablara, hablaras, hablara, habláramos, hablarais, hablaran* ; *tuvieron : tuviera* ; *fueron : fuera* ; *dijeron : dijera*.

## La concordance des temps
| Verbe principal | Subjonctif de la subordonnée |
| présent, futur, impératif | présent du subjonctif : *Quiero que vengas.* |
| imparfait, prétérit, conditionnel | imparfait du subjonctif : *Quería que vinieras.* |
| passé composé (*he dicho*) | présent du subjonctif le plus souvent |
Pour l’hypothèse : **si + imparfait du subjonctif**, conditionnel : *Si tuviera tiempo, viajaría más.* (Si j’avais le temps, je voyagerais davantage.) **Si + plus-que-parfait du subjonctif**, conditionnel passé : *Si hubiera sabido, habría venido.* Jamais de conditionnel après *si*.

## Cas pratique
*Consigne.* Traduire en espagnol : « Nous voulons que le client signe avant que le délai n’expire. Quand il arrivera, nous lui expliquerons le contrat. Si nous avions plus de temps, nous chercherions un fournisseur qui offre de meilleurs prix. »

*Corrigé commenté.* « Queremos que el cliente firme antes de que expire el plazo. » : *querer que* et *antes de que* exigent le subjonctif présent. « Cuando llegue, le explicaremos el contrato. » : *cuando* tourné vers le futur donne le subjonctif. « Si tuviéramos más tiempo, buscaríamos un proveedor que ofreciera mejores precios. » : *si* + imparfait du subjonctif ; antécédent inconnu, donc subjonctif, et verbe principal au conditionnel, donc imparfait du subjonctif (*ofreciera*).

*Bilan.* Devant une subordonnée, on se demande : le fait est-il certain, souhaité, douteux ou hypothétique ? les sujets sont-ils identiques ? le verbe principal est-il au présent ou au passé ?`,
          },
          questions: [
            ['Quelle phrase est correcte ?', ['Quiero que vienes.', 'Quiero que vengas.', 'Quiero que venir.', 'Quiero que vendrás.'], 1, 'Querer que exige le subjonctif présent : vengas.'],
            ['Quelle est la forme de « ser » au subjonctif présent (3e personne du singulier) ?', ['es', 'sea', 'sía', 'sería'], 1, 'Ser a un subjonctif irrégulier : sea.'],
            ['Quelle phrase est correcte pour « Quand il arrivera, je t’appellerai » ?', ['Cuando llega, te llamaré.', 'Cuando llegue, te llamaré.', 'Cuando llegará, te llamaré.', 'Cuando llegaría, te llamaré.'], 1, 'Cuando tourné vers le futur : subjonctif présent.'],
            ['« No creo que sea verdad » : pourquoi le subjonctif ?', ['Parce que creer exige toujours le subjonctif', 'Parce que la négation exprime un doute sur la vérité', 'Parce que la phrase est au passé', 'Parce que le sujet est identique'], 1, 'No creer que exprime le doute ; creer que (affirmatif) prend l’indicatif.'],
            ['Quelle phrase exprime une hypothèse irréelle correcte ?', ['Si tendría tiempo, viajaría.', 'Si tuviera tiempo, viajaría.', 'Si tengo tiempo, viajaría.', 'Si tuviera tiempo, viajo.'], 1, 'Si + imparfait du subjonctif, conditionnel dans la principale.'],
            ['Comment forme-t-on l’imparfait du subjonctif ?', ['À partir de la 3e personne du pluriel du prétérit', 'À partir de l’infinitif seul', 'À partir du futur', 'À partir de la 1re personne du présent'], 0, 'On remplace -ron par -ra : hablaron donne hablara.'],
            ['Quelle est la traduction correcte de « Je veux partir » (même sujet) ?', ['Quiero que me vaya.', 'Quiero irme.', 'Quiero que irme.', 'Quiero que voy.'], 1, 'Quand le sujet est identique, on emploie l’infinitif.'],
            ['Que signifie « ¡Ojalá gane el equipo! » ?', ['Dommage que l’équipe gagne.', 'Pourvu que l’équipe gagne !', 'L’équipe a gagné.', 'L’équipe gagnera.'], 1, 'Ojalá exprime le souhait et se construit avec le subjonctif.'],
            ['Complétez : Busco un empleado que ... inglés.', ['habla', 'hable', 'hablará', 'hablaba'], 1, 'Antécédent inconnu ou hypothétique : subjonctif.'],
            ['Complétez : Lo explico para que lo ...', ['entiendes', 'entiendas', 'entender', 'entenderás'], 1, 'Para que (but) est suivi du subjonctif.'],
            ['Complétez : Quería que tú ... a la reunión.', ['vengas', 'vinieras', 'vienes', 'vendrás'], 1, 'Verbe principal à l’imparfait : imparfait du subjonctif.'],
            ['Quelle forme est correcte après « si » dans une hypothèse irréelle du passé ?', ['Si habría sabido', 'Si hubiera sabido', 'Si he sabido', 'Si sabría'], 1, 'Si + plus-que-parfait du subjonctif, jamais de conditionnel après si.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les tournures affectives et l’obligation',
          axe: 'Espagnol : langue et traduction — 2e année',
          lecon: {
            titre: 'Gustar et ses semblables, tener que, hay que, deber',
            cours: `Deux ensembles de constructions piègent souvent les francophones : les verbes dits **affectifs**, qui fonctionnent comme *gustar*, et les expressions de l’**obligation**.

## Les verbes comme gustar
En espagnol, ce qui est apprécié est le **sujet** grammatical, et la personne qui apprécie est au **complément indirect** (*me, te, le, nos, os, les*). Le verbe s’accorde avec la chose aimée, non avec la personne.
- *Me gusta el café.* (J’aime le café.) *Me gustan los coches.* (J’aime les voitures.)
- *No me gusta trabajar los sábados.* Avec un infinitif, le verbe reste au singulier.
- Pour insister ou lever l’ambiguïté de *le / les*, on ajoute **a + pronom ou nom** : *A mí me gusta, a ti te gusta, a Ana le gusta, a ellos les gusta.*

Verbes de la même famille :
| Verbe | Sens | Exemple |
| encantar | adorer | *Me encantan los viajes.* |
| interesar | intéresser | *Le interesa la economía.* |
| molestar | gêner, déranger | *Me molesta el ruido.* |
| preocupar | inquiéter | *Nos preocupa la inflación.* |
| importar | importer, déranger | *No me importa esperar.* |
| parecer | sembler | *Me parece una buena idea.* |
| faltar | manquer | *Nos faltan datos.* |
| quedar | rester | *Me quedan dos días.* |
| hacer falta | falloir, avoir besoin | *Me hace falta tiempo.* |
| doler | faire mal | *Me duele la cabeza.* |
Attention à *gustar* au sens de « plaire » à quelqu’un : *Me gustas* signifie « tu me plais ». Pour dire qu’on aime quelqu’un d’amour, on emploie *querer* ou *amar* ; *echar de menos* veut dire « manquer à quelqu’un » du point de vue de celui qui ressent l’absence.

## Exprimer l’obligation
| Construction | Valeur | Exemple |
| **tener que** + infinitif | obligation personnelle, nécessité | *Tengo que entregar el informe.* |
| **hay que** + infinitif | obligation impersonnelle, générale | *Hay que pagar los impuestos.* |
| **deber** + infinitif | devoir moral, conseil fort | *Debes respetar el contrato.* |
| **haber de** + infinitif | obligation, plus soutenu | *Hemos de reconocer que...* |
| **es necesario / hace falta que** + subjonctif | nécessité | *Es necesario que firmes.* |
| **hacer falta** + infinitif ou nom | falloir | *Hace falta revisar las cuentas.* |
Pour la négation, attention : **no tienes que** exprime l’absence d’obligation (*No tienes que venir* : tu n’es pas obligé de venir), tandis que **no debes** exprime l’interdiction ou le conseil de ne pas faire (*No debes fumar aquí*). **No hay que** exprime « il ne faut pas ».

## Deber de et deber
*Deber* + infinitif exprime l’obligation. *Deber de* + infinitif exprime la **probabilité** : *Debe de estar en casa* (Il doit être chez lui, probablement). La distinction est moins stricte dans l’usage courant, mais reste enseignée.

## Le se impersonnel
Pour une règle générale : *Se prohíbe fumar. Se necesita experiencia. Se venden pisos.* Le verbe s’accorde avec le nom pluriel (*se venden*) quand le nom est le sujet de la passive réfléchie.

## Cas pratique
*Consigne.* Traduire en espagnol : « L’inflation nous inquiète. Nous n’avons pas besoin de licencier : il faut surtout réduire les coûts. Les clients doivent payer à trente jours. Il est interdit de fumer dans l’entreprise. »

*Corrigé commenté.* « Nos preocupa la inflación. » : *preocupar* fonctionne comme *gustar*, le sujet est « la inflación », donc le verbe est au singulier. « No tenemos que despedir; hay que reducir costes. » : *no tener que* pour l’absence d’obligation et *hay que* pour la nécessité générale. « Los clientes deben pagar a treinta días. » : *deber* pour l’obligation contractuelle. « Se prohíbe fumar en la empresa. » : se impersonnel pour une interdiction générale.

*Bilan.* Pour les verbes affectifs, on identifie d’abord ce qui est ressenti, qui devient le sujet ; pour l’obligation, on choisit la construction selon qu’elle est personnelle, générale ou morale.`,
          },
          questions: [
            ['Quelle phrase est correcte ?', ['Yo gusto el café.', 'Me gusta el café.', 'Yo me gusto el café.', 'Me gusto el café.'], 1, 'Gustar se construit avec un complément indirect : me gusta.'],
            ['Complétez : Me ... los viajes largos.', ['gusta', 'gustan', 'gusto', 'gustamos'], 1, 'Le verbe s’accorde avec la chose aimée : los viajes, pluriel.'],
            ['Que signifie « No tienes que venir » ?', ['Tu ne dois pas venir.', 'Tu n’es pas obligé de venir.', 'Tu ne peux pas venir.', 'Tu dois venir.'], 1, 'No tener que exprime l’absence d’obligation.'],
            ['Quelle expression marque une obligation impersonnelle ?', ['tengo que', 'hay que', 'debo de', 'quiero'], 1, 'Hay que + infinitif : il faut, sans sujet précis.'],
            ['Que signifie « Debe de estar en casa » ?', ['Il doit rester chez lui.', 'Il doit probablement être chez lui.', 'Il n’a pas le droit d’être chez lui.', 'Il veut être chez lui.'], 1, 'Deber de + infinitif exprime la probabilité.'],
            ['Quelle phrase traduit « La hausse des prix m’inquiète » ?', ['Yo preocupo la subida de precios.', 'Me preocupa la subida de precios.', 'Me preocupan la subida de precios.', 'Preocupo la subida de precios.'], 1, 'Preocupar se construit comme gustar : le sujet est « la subida de precios », donc singulier.'],
            ['Quelle phrase exprime l’interdiction ?', ['No tienes que fumar.', 'No debes fumar.', 'No hace falta fumar.', 'No necesitas fumar.'], 1, 'No debes exprime l’interdiction ou le conseil négatif.'],
            ['Complétez : A Ana ... interesa la economía.', ['me', 'te', 'le', 'les'], 2, 'Ana est une troisième personne du singulier : le.'],
            ['Que signifie « Me hace falta tiempo » ?', ['J’ai du temps.', 'J’ai besoin de temps.', 'Je fais du temps.', 'Je perds du temps.'], 1, 'Hacer falta : falloir, avoir besoin.'],
            ['« Se prohíbe fumar » est…', ['une construction réfléchie à sens impersonnel', 'un impératif', 'un subjonctif', 'un futur'], 0, 'Le se impersonnel exprime une règle générale.'],
            ['Complétez : Es necesario que (tú) ... hoy.', ['firmas', 'firmes', 'firmar', 'firmarás'], 1, 'Après une expression de nécessité, le subjonctif présent : firmes.'],
            ['Quelle construction est la plus adaptée pour « Nous devons reconnaître » à l’écrit soutenu ?', ['Hemos de reconocer', 'Hay reconocer', 'Se hacen reconocer', 'Nos falta reconocer'], 0, 'Haber de + infinitif est une tournure soutenue de l’obligation.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La traduction de presse économique',
          axe: 'Espagnol : langue et traduction — 2e année',
          lecon: {
            titre: 'Lire et traduire la presse économique hispanophone',
            cours: `La presse économique espagnole et latino-américaine (*Expansión, Cinco Días, El Economista, El Cronista*) utilise un vocabulaire spécialisé, des titres elliptiques et une façon particulière d’écrire les chiffres. La version vers le français exige de reconnaître les faux amis et de rétablir des phrases complètes.

## Vocabulaire de base
| Espagnol | Français |
| la cifra de negocios, la facturación | le chiffre d’affaires |
| los beneficios / las pérdidas | les bénéfices / les pertes |
| las acciones, la bolsa | les actions, la Bourse |
| el IBEX 35 | l’indice boursier de référence espagnol |
| la prima de riesgo | l’écart de taux avec l’emprunt allemand |
| el paro, el desempleo | le chômage |
| el IPC (índice de precios al consumo) | l’indice des prix à la consommation |
| el PIB (producto interior bruto) | le PIB |
| el déficit público, la deuda | le déficit public, la dette |
| la plantilla | les effectifs |
| el ERE (expediente de regulación de empleo) | le plan de licenciements collectifs |
| la OPA (oferta pública de adquisición) | l’offre publique d’achat |
| el BCE, los tipos de interés | la BCE, les taux d’intérêt |

## Faux amis courants
- *eventual* : occasionnel, temporaire (*un contrato eventual* : un contrat temporaire), non « éventuel » (= *posible*).
- *actualmente* : actuellement (vrai ami) ; *en realidad* : en réalité ; *de hecho* : en fait.
- *realizar* : effectuer, mener à bien ; *darse cuenta* : se rendre compte.
- *soportar* : supporter, endurer ; *sostener* : soutenir.
- *la firma* : la signature, mais aussi l’entreprise ; *el despacho* : le cabinet, le bureau.
- *billón* : mille milliards (10 puissance 12) et non « un milliard ». Un milliard se dit **mil millones** ; en espagnol, *un billón* diffère de l’anglais *billion*.

## Verbes de variation
Hausse : *subir, aumentar, crecer, repuntar* (rebondir), *dispararse* (s’envoler). Baisse : *bajar, descender, caer, desplomarse* (s’effondrer), *retroceder* (reculer). Stabilité : *mantenerse, estabilizarse*.
Les prépositions donnent le sens : *subir un 3 %* (de 3 %), *subir hasta el 3 %* (jusqu’à 3 %), *pasar del 2 % al 4 %*, *un aumento del 3 %*.

## Les chiffres
La **virgule** est le séparateur décimal (*3,5 %*) et le **point** sépare les milliers (*1.000.000*), l’inverse de l’anglais. La notation *1 000* avec espace fine est aussi courante. On écrit *el 5 %* avec un espace avant le symbole.

## Les titres
Les titres emploient souvent le **présent** pour un fait passé, suppriment les articles et les verbes auxiliaires : *El Ibex cierra en rojo* (L’Ibex termine en baisse), *El paro baja en 80.000 personas* (Le chômage baisse de 80 000 personnes). Le français rétablit un verbe et un article.

## Cas pratique
*Texte à traduire.* « La facturación de la empresa cayó un 8 % en el último ejercicio, mientras que su plantilla se redujo en 1.200 trabajadores tras un ERE. Las acciones se desplomaron hasta su nivel más bajo en tres años. »

*Version.* « Le chiffre d’affaires de l’entreprise a reculé de 8 % lors du dernier exercice, tandis que ses effectifs ont diminué de 1 200 salariés à la suite d’un plan de licenciements collectifs. L’action s’est effondrée jusqu’à son plus bas niveau en trois ans. »

*Commentaire.* *Facturación* est rendu par « chiffre d’affaires » ; *cayó un 8 %* par « a reculé de 8 % » ; *ERE* est expliqué car il n’a pas d’équivalent direct ; *1.200* devient « 1 200 » ; *desplomarse hasta* garde l’idée de chute jusqu’à un niveau.

*Bilan.* Trois vérifications : le terme technique, le sens exact des prépositions et des chiffres, et l’explication des réalités propres au pays (ERE, OPA, prima de riesgo).`,
          },
          questions: [
            ['« Un billón » en espagnol vaut…', ['un milliard', 'mille milliards', 'un million', 'cent millions'], 1, 'Un billón vaut un million de millions ; un milliard se dit mil millones.'],
            ['Comment s’écrit en espagnol « 3,5 % » ?', ['3.5 %', '3,5 %', '3’5 %', '3;5 %'], 1, 'La virgule est le séparateur décimal.'],
            ['Que désigne « el paro » ?', ['le chômage', 'la grève de la faim', 'le profit', 'l’arrêt cardiaque'], 0, 'El paro désigne le chômage.'],
            ['Que veut dire « un contrato eventual » ?', ['un contrat éventuel', 'un contrat temporaire', 'un contrat à vie', 'un contrat annulé'], 1, 'Eventual signifie occasionnel ou temporaire.'],
            ['Que signifie « subir un 3 % » ?', ['monter jusqu’à 3 %', 'monter de 3 %', 'monter à 3 pour cent près', 'baisser de 3 %'], 1, 'Subir un 3 % : monter de 3 % ; subir hasta el 3 % : monter jusqu’à 3 %.'],
            ['Que désigne « la prima de riesgo » ?', ['l’écart de taux d’emprunt avec l’Allemagne', 'une prime d’assurance auto', 'un bonus de fin d’année', 'un impôt'], 0, 'C’est l’écart entre le taux d’emprunt d’un État et celui de l’Allemagne.'],
            ['Que signifie « desplomarse » ?', ['monter', 's’effondrer', 'se stabiliser', 'se développer'], 1, 'Desplomarse : s’effondrer.'],
            ['Que signifie « la plantilla » dans une entreprise ?', ['les effectifs', 'la plante', 'le modèle de lettre', 'la clientèle'], 0, 'La plantilla désigne l’ensemble du personnel de l’entreprise.'],
            ['Que désigne « una OPA » ?', ['une offre publique d’achat', 'une opération bancaire', 'un organisme public', 'un plan d’épargne'], 0, 'OPA : oferta pública de adquisición.'],
            ['« El Ibex cierra en rojo » signifie…', ['L’Ibex termine en baisse', 'L’Ibex ferme un bureau rouge', 'L’Ibex termine en hausse', 'L’Ibex est suspendu'], 0, 'En rojo signifie en perte ou en baisse.'],
            ['« Realizar un estudio » signifie…', ['se rendre compte d’une étude', 'effectuer une étude', 'étudier la réalité', 'annuler une étude'], 1, 'Realizar signifie effectuer, mener à bien ; se rendre compte se dit darse cuenta.'],
            ['Dans « 1.200 », le point est…', ['un séparateur décimal', 'un séparateur de milliers', 'un signe de multiplication', 'une abréviation'], 1, 'En espagnol, le point sépare les milliers : 1.200 = mille deux cents.'],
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
