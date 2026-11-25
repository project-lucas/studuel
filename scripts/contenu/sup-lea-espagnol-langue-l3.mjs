// ESPAGNOL : LANGUE ET TRADUCTION — L3 LEA (licence de langues étrangères appliquées anglais-espagnol, 3e année).
// Matière `lea-espagnol-langue`, classe « L3 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-espagnol-langue',
  nom: 'Espagnol : langue et traduction',

  titreMigration: 'ESPAGNOL LANGUE ET TRADUCTION L3 LEA — TRADUCTION SPÉCIALISÉE, CORRESPONDANCE COMMERCIALE, ESPAGNOL D’AMÉRIQUE (3 chapitres)',

  motif: `Contenu de la matière lea-espagnol-langue de la licence LEA anglais-espagnol,
troisième année (classe « L3 lea »).

Trois chapitres : la traduction spécialisée ; la correspondance commerciale ; l’espagnol d’Amérique.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La traduction spécialisée',
          axe: 'Espagnol : langue et traduction — 3e année',
          lecon: {
            titre: 'Traduire des textes juridiques, économiques et commerciaux : lexique, structures, faux amis',
            cours: `La **traduction spécialisée** (*traducción especializada*) porte sur des textes techniques : contrats, statuts de sociétés, actes notariés, documents comptables, notices. L’étudiant de LEA doit y associer trois compétences : la compréhension du **domaine**, la maîtrise du **lexique** et le respect du **genre** du texte d’arrivée. La traduction n’est pas un transcodage mot à mot : elle recherche l’**équivalent fonctionnel**.

## Les formes de sociétés
| Espagnol | Sigle | Français |
| *sociedad anónima* | S.A. | société anonyme |
| *sociedad de responsabilidad limitada* ou *sociedad limitada* | S.L. | société à responsabilité limitée |
| *sociedad colectiva* | S.C. | société en nom collectif |
| *sociedad comanditaria* | S. en C. | société en commandite |
| *empresario individual* ou *autónomo* | | entrepreneur individuel |

Les termes voisins du droit français ne se recouvrent pas toujours exactement : le *Registro Mercantil* correspond au registre du commerce et des sociétés, la *escritura pública* à l’acte notarié, le *notario* au notaire, le *capital social* au capital social, la *junta general* à l’assemblée générale.

## La structure d’un contrat espagnol
Un contrat espagnol suit souvent un plan fixe.
1. **Encabezamiento** : lieu et date, par exemple *En Madrid, a 12 de mayo de 2026*.
2. **REUNIDOS** (ou *COMPARECEN*) : l’identité des parties. *De una parte, D. Juan García..., y de otra, la sociedad...*
3. **EXPONEN** : l’exposé des motifs (« les parties exposent que... »).
4. **CLÁUSULAS** (ou *ESTIPULACIONES*) : *Primera.- Objeto del contrato*, *Segunda.- Precio*, etc.
5. **Fórmula de cierre** et signatures : *Y en prueba de conformidad, las partes firman el presente contrato por duplicado.*

## Lexique juridique et économique
| Espagnol | Français |
| *incumplimiento* | inexécution, manquement |
| *indemnización por daños y perjuicios* | dommages-intérêts |
| *fuerza mayor* | force majeure |
| *plazo* | délai |
| *demanda* | demande en justice, assignation |
| *sentencia* | jugement |
| *juzgado*, *tribunal* | juridiction |
| *fuero* | juridiction compétente |
| *cláusula penal* | clause pénale |
| *rescisión* ou *resolución* | résiliation, résolution |
| *derecho de desistimiento* | droit de rétractation |
| *balance*, *cuenta de resultados* | bilan, compte de résultat |
| *ejercicio económico* | exercice comptable |
| *IVA* (impuesto sobre el valor añadido) | TVA |

## Les traits du style juridique espagnol
- **Phrases longues** avec propositions imbriquées et énumérations : en français, on les coupe en phrases plus courtes.
- **Gérondif** et **participe** : *siendo el precio...* (« le prix étant... »), *dicho contrato* (« ledit contrat »), *la citada empresa* (« ladite entreprise »).
- **Passif réfléchi** : *se entenderá que...* (« il sera entendu que... »), *se prohíbe...*
- **Futur de l’indicatif** pour les obligations : *El vendedor entregará la mercancía...* (« Le vendeur livrera la marchandise... »). Les archaïsmes comme le **futur du subjonctif** (*el que incumpliere*, « celui qui manquera à ») sont rares aujourd’hui mais subsistent dans les textes anciens ou législatifs.
- **Formules figées** : *a todos los efectos* (« à tous égards »), *sin perjuicio de* (« sans préjudice de »), *en virtud de* (« en vertu de »), *de conformidad con* (« conformément à »), *a tenor de* (« aux termes de »).

## Les faux amis
- *actual* : actuel (non « réel »), *actualmente* : actuellement ; *realmente* : réellement.
- *asistir a* : assister à (une réunion) ; *asistir a alguien* : aider.
- *librería* : librairie ; la bibliothèque se dit *biblioteca*.
- *éxito* : succès (non « sortie »).
- *demandar* : poursuivre en justice ; demander se dit *pedir* ou *solicitar*.
- *presupuesto* : devis ou budget, selon le contexte.
- *contestar* : répondre ; *sujeto* : individu, sujet ; *apellido* : nom de famille ; *carpeta* : dossier, classeur.

## Les écueils de la traduction
- **Les majuscules** : en espagnol, les noms de mois et de jours ne prennent pas de majuscule, ce que le traducteur doit respecter.
- **Les chiffres** : le point sépare les milliers (*1.000*) et la virgule les décimales (*3,5 %*) : la virgule décimale est la même qu’en français (qui sépare les milliers par une espace), à la différence de l’anglais.
- **Les dates** : jour, mois, année (*12/05/2026* est le 12 mai).
- **Le registre** : le tutoiement (*tú*) est exclu des contrats ; on emploie la troisième personne ou *usted*.

## Cas pratique
*Texte à traduire.* « El vendedor se compromete a entregar la mercancía en un plazo de treinta días a partir de la firma del presente contrato. En caso de incumplimiento, el comprador tendrá derecho a una indemnización por daños y perjuicios, sin perjuicio de la rescisión del contrato. »

*Version.* « Le vendeur s’engage à livrer la marchandise dans un délai de trente jours à compter de la signature du présent contrat. En cas d’inexécution, l’acheteur aura droit à des dommages-intérêts, sans préjudice de la résiliation du contrat. »

*Commentaire.* *Se compromete a* devient « s’engage à » ; *a partir de* se rend par « à compter de », formule juridique ; *incumplimiento* est rendu par « inexécution » ; *sin perjuicio de* se traduit mot pour mot par « sans préjudice de » ; *rescisión* par « résiliation ». Le futur *tendrá* est conservé comme futur en français.

*Bilan.* On identifie le domaine, on vérifie chaque terme dans un texte parallèle, on respecte les formules figées du genre et on évite les faux amis.`,
          },
          questions: [
            ['Que signifie « S.L. » dans une raison sociale espagnole ?', ['Société limitée, équivalent d’une SARL', 'Société lyonnaise', 'Syndicat libre', 'Société en liquidation'], 0, 'S.L. : sociedad limitada, proche de la SARL française.'],
            ['Que désigne « escritura pública » ?', ['un acte notarié', 'une écriture comptable', 'un journal', 'une facture'], 0, 'L’escritura pública est l’acte reçu par un notario.'],
            ['Comment traduit-on « incumplimiento » dans un contrat ?', ['accomplissement', 'inexécution', 'compliment', 'exécution'], 1, 'Incumplimiento : manquement, inexécution des obligations.'],
            ['Que signifie « sin perjuicio de » ?', ['sans préjudice de', 'avec préjudice pour', 'sans jugement', 'hors de prix'], 0, 'Formule juridique : sans préjudice de.'],
            ['Que signifie « actualmente » ?', ['réellement', 'actuellement', 'autrefois', 'jamais'], 1, 'Actualmente est un faux ami : actuellement.'],
            ['Que veut dire « librería » ?', ['bibliothèque', 'librairie', 'liberté', 'livre comptable'], 1, 'Librería : librairie ; la bibliothèque se dit biblioteca.'],
            ['Dans un contrat, que contient la partie « REUNIDOS » ?', ['les clauses financières', 'l’identité des parties', 'les signatures', 'les annexes'], 1, 'REUNIDOS présente les comparants, c’est-à-dire les parties.'],
            ['Comment traduit-on « el citado contrato » ?', ['le contrat cité', 'ledit contrat', 'le citoyen contrat', 'ce contrat-là uniquement'], 1, 'Citado se rend souvent par « ledit » dans la langue juridique.'],
            ['Que signifie « demandar » en espagnol ?', ['demander', 'poursuivre en justice', 'demeurer', 'décider'], 1, 'Demandar est un faux ami : poursuivre en justice.'],
            ['Comment s’appelle le registre du commerce espagnol ?', ['Registro Mercantil', 'Registro Civil uniquement', 'Catastro', 'Boletín Oficial'], 0, 'Le Registro Mercantil enregistre les sociétés commerciales.'],
            ['Que signifie « a tenor de » ?', ['aux termes de', 'au ténor de', 'à la tension de', 'en dehors de'], 0, 'A tenor de : aux termes de, selon.'],
            ['Quelle personne utilise-t-on dans un contrat ?', ['Le tutoiement', 'La troisième personne ou usted', 'Le vosotros', 'Toujours le « yo »'], 1, 'Le registre juridique exclut le tutoiement.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La correspondance commerciale',
          axe: 'Espagnol : langue et traduction — 3e année',
          lecon: {
            titre: 'Lettres et courriels commerciaux en espagnol : structure, formules, vocabulaire',
            cours: `La **correspondance commerciale** (*correspondencia comercial*) est l’un des savoir-faire centraux d’un diplômé de LEA. Elle sert à demander une offre, passer une commande, accuser réception, réclamer, relancer un paiement. Les usages sont plus formels qu’en anglais : la politesse et les formules figées y tiennent une grande place.

## La structure d’une lettre commerciale
1. **Membrete** : en-tête de l’entreprise (nom, adresse, téléphone, courriel).
2. **Lugar y fecha** : *Barcelona, 12 de mayo de 2026* (mois en minuscule).
3. **Destinatario** : nom, adresse.
4. **Referencia** : *Su ref.: pedido nº 4521* ; *Nuestra ref.:...*
5. **Asunto** : objet. *Asunto: Reclamación por retraso en la entrega.*
6. **Saludo** (formule d’appel).
7. **Cuerpo** : texte, un paragraphe par idée.
8. **Despedida** (formule de politesse finale).
9. **Firma** : signature, nom, fonction.
10. **Anexos** : pièces jointes, signalées par *Adj.:* ou *Anexo:*.

## Les formules d’appel (saludo)
| Situation | Formule |
| destinataire inconnu | *Muy señores míos:* / *Estimados señores:* |
| un homme nommé | *Estimado señor García:* |
| une femme nommée | *Estimada señora López:* |
| formel traditionnel | *Distinguido señor:* |
| plus chaleureux | *Apreciado cliente:* |

En Amérique latine, on rencontre aussi *De mi consideración:* ou *De nuestra consideración:*.

## Les formules de politesse finales
- *Atentamente,* ou *Le saluda atentamente,* (la plus courante).
- *Reciba un cordial saludo,* (cordial, usuelle).
- *Sin otro particular, le saluda muy atentamente,* (« sans autre objet, recevez mes salutations »).
- *Quedamos a la espera de sus noticias.* (« Dans l’attente de votre réponse »).
- *Agradeciéndole de antemano su atención,* (« Vous remerciant d’avance »).

## Les formules courantes du corps de la lettre
- Ouverture : *Nos dirigimos a ustedes para...* (« Nous nous adressons à vous pour... ») ; *En respuesta a su carta del 3 de mayo...* ; *Acusamos recibo de su pedido...*
- Demande : *Le agradeceríamos que nos enviara...* (conditionnel + subjonctif imparfait) ; *Les rogamos que nos remitan su catálogo.*
- Information : *Nos es grato comunicarle que...* (« Nous avons le plaisir de vous informer que ») ; *Lamentamos informarle de que...*
- Pièces jointes : *Adjunto les enviamos nuestra factura.* ; *Les remitimos adjunta...*
- Relance : *Nos permitimos recordarles que el pago vence el...*
- Réclamation : *Lamentamos comunicarles que la mercancía llegó dañada.*

## Le vocabulaire du circuit de commande
| Espagnol | Français |
| *solicitud de oferta* | demande d’offre |
| *presupuesto*, *oferta* | devis, offre |
| *pedido* | commande |
| *albarán* | bon de livraison |
| *factura* | facture |
| *plazo de entrega* | délai de livraison |
| *forma de pago* | mode de paiement |
| *transferencia bancaria* | virement bancaire |
| *domiciliación bancaria* | prélèvement |
| *letra de cambio* | lettre de change |
| *pagaré* | billet à ordre |
| *contra reembolso* | contre remboursement |
| *descuento* | remise |
| *recargo* | majoration |
| *a treinta días fecha factura* | à trente jours date de facture |
| *reclamación* | réclamation |

## Le courriel professionnel
Le **courriel** (*correo electrónico*) est plus bref, mais conserve la politesse. On emploie *Estimado/a [nom]* ou *Buenos días*, un objet précis et la formule *Un cordial saludo* ou *Saludos cordiales*. Les abréviations restent limitées : *Adj.* pour pièce jointe, *Ref.* pour référence, *Sr.* et *Sra.* pour monsieur et madame. En espagnol, les deux-points suivent la formule d’appel, et non la virgule.

## Les erreurs à éviter
- Écrire les mois ou les jours avec une majuscule.
- Employer le tutoiement avec un client.
- Calquer l’anglais ou le français : *Je vous prie d’agréer*... ne se traduit pas mot à mot.
- Oublier l’objet et la référence.
- Négliger les accents et la ponctuation (*¿...?*, *¡...!*).

## Cas pratique
*Consigne.* Rédiger une relance de paiement à une société espagnole pour la facture nº 2025-318 de 4 500 euros, échue le 30 avril.

*Proposition.* « Asunto: Recordatorio de pago – Factura nº 2025-318. Estimados señores: Nos permitimos recordarles que la factura nº 2025-318, por un importe de 4.500 euros, venció el pasado 30 de abril. Hasta la fecha no hemos recibido el pago. Les rogamos que procedan a la transferencia a la mayor brevedad. Si ya la han efectuado, les agradeceríamos que ignoraran esta carta. Quedamos a su disposición. Atentamente, Marie Dupont, Departamento de Contabilidad. »

*Commentaire.* L’objet cite la facture ; le ton est ferme mais poli ; *a la mayor brevedad* est une formule usuelle (« dans les meilleurs délais ») ; le montant s’écrit avec un point pour les milliers.

*Bilan.* Une bonne lettre espagnole suit la structure de l’en-tête à la signature, emploie des formules figées et reste polie même en réclamation.`,
          },
          questions: [
            ['Quelle formule d’appel convient à un destinataire inconnu ?', ['Hola amigos', 'Muy señores míos', 'Querido tú', 'Oye'], 1, 'Muy señores míos ou Estimados señores s’emploient pour un destinataire non identifié.'],
            ['Que signifie « albarán » ?', ['facture', 'bon de livraison', 'devis', 'reçu de caisse'], 1, 'L’albarán est le bon de livraison.'],
            ['Comment écrit-on correctement la date ?', ['Madrid, 12 de Mayo de 2026', 'Madrid, 12 de mayo de 2026', 'Madrid, Doce Mayo 2026', 'Madrid 2026 mayo 12'], 1, 'Les noms de mois s’écrivent en minuscule en espagnol.'],
            ['Que signifie « acusamos recibo de » ?', ['nous accusons de reçu', 'nous accusons réception de', 'nous recevons la faute de', 'nous refusons'], 1, 'Acusar recibo : accuser réception.'],
            ['Quelle formule clôt une lettre dans l’attente d’une réponse ?', ['Quedamos a la espera de sus noticias', 'Hasta nunca', 'Nos vemos', 'Que te vaya bien'], 0, 'Formule usuelle : dans l’attente de votre réponse.'],
            ['Que désigne « contra reembolso » ?', ['paiement d’avance', 'paiement à la livraison contre remboursement', 'paiement en crédit', 'virement'], 1, 'Contra reembolso : l’acheteur règle à la réception.'],
            ['Qu’est-ce qu’un « pagaré » ?', ['un billet à ordre', 'une carte bancaire', 'un chèque de voyage', 'un impôt'], 0, 'Le pagaré est un billet à ordre.'],
            ['Quel est le signe de ponctuation après la formule d’appel en espagnol ?', ['Les deux-points', 'La virgule', 'Le point-virgule', 'Aucun'], 0, 'On écrit Estimados señores: avec des deux-points.'],
            ['Que signifie « plazo de entrega » ?', ['mode de paiement', 'délai de livraison', 'prix unitaire', 'remise'], 1, 'Plazo de entrega : délai de livraison.'],
            ['Que veut dire « a treinta días fecha factura » ?', ['paiement à trente jours date de facture', 'trente jours avant la facture', 'trente factures par jour', 'paiement immédiat'], 0, 'Le délai de trente jours court à partir de la date de la facture.'],
            ['Quelle expression signifie « dans les meilleurs délais » ?', ['a la mayor brevedad', 'con mucho gusto', 'por lo tanto', 'sin embargo'], 0, 'A la mayor brevedad : le plus rapidement possible.'],
            ['Le tutoiement est-il admis dans une lettre commerciale formelle ?', ['Oui, toujours', 'Non, on emploie usted ou la troisième personne', 'Seulement avec les clients étrangers', 'Seulement en Espagne'], 1, 'La correspondance commerciale formelle exclut le tutoiement.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'L’espagnol d’Amérique',
          axe: 'Espagnol : langue et traduction — 3e année',
          lecon: {
            titre: 'Variétés de l’espagnol américain : phonétique, voseo, lexique, usages professionnels',
            cours: `L’espagnol est parlé sur plusieurs continents, mais la grande majorité de ses locuteurs vit en **Amérique**, et non en Espagne. Un traducteur ou un commercial de LEA doit donc connaître les **variétés américaines** : elles ne sont pas des déformations de l’espagnol de Castille, mais des variétés à part entière, reconnues par les académies de la langue.

## Une langue, plusieurs normes
- L’**Académie royale espagnole** (RAE) et l’**Association des académies de la langue espagnole** (ASALE), qui regroupe les académies des pays hispanophones, travaillent à une norme commune : *panhispánica*. Leurs ouvrages (dictionnaire, grammaire, *Diccionario de americanismos*) incluent les usages américains.
- On distingue schématiquement des zones : **Mexique et Amérique centrale**, **Caraïbes** (Cuba, Porto Rico, République dominicaine), **Andes** (Colombie, Pérou, Bolivie, Équateur), **Río de la Plata** (Argentine, Uruguay), **Chili**. Les différences sont plus fortes entre ces zones qu’entre « l’Espagne » et « l’Amérique ».
- À cela s’ajoute l’espagnol des **États-Unis**, en contact avec l’anglais (*espanglish*).

## Les traits phonétiques
- **Seseo** : la lettre *z* et le *c* devant *e*, *i* se prononcent /s/ (et non /θ/ comme en Castille). *Zapato*, *cielo*, *gracias* se prononcent avec un /s/. C’est la norme dans tout le monde hispanophone américain.
- **Yeísmo** : *ll* et *y* se prononcent de la même façon. Dans la zone du Río de la Plata, ce son est plus chuintant (*sheísmo* ou *zheísmo*).
- **Affaiblissement du /s/ final** dans les Caraïbes et dans certaines régions côtières : *los amigos* se prononce proche de « lo amigo ».

## Le voseo et ustedes
- **Voseo** : emploi de *vos* au lieu de *tú* pour le tutoiement. Il est courant en Argentine, en Uruguay, au Paraguay et dans une grande partie de l’Amérique centrale. Les formes verbales changent : *vos tenés*, *vos sos*, *vos querés*, *vos hablás*.
- **Ustedes** : dans toute l’Amérique, *ustedes* remplace *vosotros* pour le pluriel, y compris entre amis. *Vosotros* ne s’emploie pas : *ustedes tienen* au lieu de *vosotros tenéis*.
- **Usted** de respect, voire de tendresse, entre proches dans certaines régions (Colombie notamment).

## Les temps verbaux
- Le **prétérit** (*pretérito perfecto simple*) est préféré au passé composé pour des faits récents : *Hoy llegué tarde* (en Amérique) contre *Hoy he llegado tarde* (en Espagne).
- Le **leísmo** (*le* au lieu de *lo* pour un complément direct masculin) est moins fréquent.
- Le *vosotros* et les pronoms enclitiques sont moins utilisés.

## Le lexique : exemples
| Espagne | Amérique (exemples) | Français |
| *coche* | *carro* (Mexique, Colombie), *auto* (Argentine) | voiture |
| *ordenador* | *computadora* (Mexique, Argentine), *computador* (Colombie, Chili) | ordinateur |
| *móvil* | *celular* | téléphone portable |
| *patata* | *papa* | pomme de terre |
| *zumo* | *jugo* | jus |
| *melocotón* | *durazno* | pêche |
| *gafas* | *lentes* | lunettes |
| *piso* | *departamento* (Argentine, Mexique), *apartamento* | appartement |
| *autobús* | *camión* (Mexique), *colectivo* (Argentine), *guagua* (Caraïbes) | autobus |

Un mot peut avoir des sens très différents d’un pays à l’autre : *coger* est courant en Espagne au sens de « prendre » mais est grossier dans plusieurs pays d’Amérique, où l’on dit *tomar* ou *agarrar*. Le traducteur doit connaître le public visé.

## Les emprunts aux langues indigènes
L’espagnol américain a intégré des mots des langues amérindiennes : *tomate*, *chocolate*, *aguacate* (nahuatl), *maíz*, *canoa*, *huracán*, *hamaca* (taïno), *pampa*, *puma*, *cóndor* (quechua).

## Usages professionnels
- **Politesse** : les formules de respect et de relation personnelle ont une grande importance ; on prend le temps de saluer et de s’informer avant d’entrer dans le vif.
- **Titres** : on emploie *Licenciado*, *Ingeniero*, *Doctor* devant le nom (très courant au Mexique et en Amérique du Sud).
- **Traduction et localisation** : un texte destiné à un public américain évite les termes très « péninsulaires » (*vosotros*, *ordenador*, *móvil*) ou adopte une version « neutre » (*español neutro*). Pour un produit, on adapte selon le pays cible (Mexique, Argentine, Colombie...).
- **Doublage et sous-titrage** : le marché du doublage distingue souvent « espagnol d’Espagne » et « espagnol latino ».

## Cas pratique
*Consigne.* Adapter pour un public mexicain, puis argentin, la phrase espagnole péninsulaire : « ¿Vosotros habéis cogido el coche y comprado un ordenador y un móvil? »

*Corrigé.* Mexique : « ¿Ustedes tomaron el carro y compraron una computadora y un celular? » Argentine : « ¿Ustedes agarraron el auto y compraron una computadora y un celular? ». Les changements portent sur le pronom (*ustedes* à la place de *vosotros*), le temps (prétérit à la place du passé composé), le verbe (*coger* évité) et le lexique (*carro* ou *auto*, *computadora*, *celular*). Pour le tutoiement singulier argentin, on dirait *¿Vos agarraste el auto?*

*Bilan.* L’espagnol américain est une pluralité de variétés : il faut identifier le public, adapter pronoms, verbes et lexique, et se méfier des mots à double sens.`,
          },
          questions: [
            ['Que désigne le « seseo » ?', ['La prononciation de z et c devant e, i comme /s/', 'La suppression des voyelles', 'L’emploi de vosotros', 'Un accent régional du français'], 0, 'Dans tout l’espagnol américain, z et ce, ci se prononcent /s/.'],
            ['Qu’est-ce que le « voseo » ?', ['L’emploi de vos au lieu de tú', 'Un jeu de voix', 'Le vouvoiement', 'Un temps verbal'], 0, 'Le voseo remplace tú par vos dans certaines régions (Argentine, Uruguay...).'],
            ['Quelle forme est typique du voseo argentin ?', ['vos tenés', 'vos tienes uniquement', 'vosotros tenéis', 'él tiene'], 0, 'En voseo, vos tenés remplace tú tienes.'],
            ['Que remplace « ustedes » en Amérique ?', ['vosotros', 'nosotros', 'ellos', 'tú'], 0, 'Dans toute l’Amérique hispanophone, ustedes remplace vosotros.'],
            ['Que dit-on en Amérique pour « téléphone portable » ?', ['móvil', 'celular', 'vosotros', 'ordenador'], 1, 'Celular est courant en Amérique ; móvil est l’usage péninsulaire.'],
            ['Quel est l’équivalent américain de « patata » ?', ['papa', 'papel', 'patio', 'palta'], 0, 'En Amérique, la pomme de terre se dit papa.'],
            ['Quel temps est préféré en Amérique pour un fait récent ?', ['Le pretérito perfecto simple', 'Le futur', 'Le plus-que-parfait', 'Le subjonctif présent'], 0, 'On dit plus volontiers hoy llegué que hoy he llegado.'],
            ['Que signifie ASALE ?', ['Association des académies de la langue espagnole', 'Association des assureurs d’Espagne', 'Académie des sciences d’Amérique latine', 'Association de la langue anglaise'], 0, 'L’ASALE regroupe les académies de la langue de tous les pays hispanophones.'],
            ['Quel mot d’origine nahuatl est passé dans la langue ?', ['chocolate', 'zapato', 'mesa', 'calle'], 0, 'Chocolate, tomate et aguacate viennent du nahuatl.'],
            ['Pourquoi se méfier du verbe « coger » en Amérique ?', ['Il est inconnu', 'Il est grossier dans plusieurs pays', 'Il est réservé au droit', 'Il est un archaïsme'], 1, 'Dans plusieurs pays, coger a un sens vulgaire ; on préfère tomar ou agarrar.'],
            ['Qu’est-ce que l’« español neutro » ?', ['Une variété évitant les termes trop régionaux', 'Une langue artificielle sans grammaire', 'L’espagnol parlé sans verbes', 'L’espagnol écrit uniquement'], 0, 'C’est un espagnol de communication large, utilisé en doublage et localisation.'],
            ['Quel titre précède souvent le nom dans le monde professionnel hispanophone ?', ['Licenciado ou Ingeniero', 'Camarada', 'Maestro uniquement', 'Aucun titre jamais'], 0, 'Les titres universitaires et professionnels sont très employés.'],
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
