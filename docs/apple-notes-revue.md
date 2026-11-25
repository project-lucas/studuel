# Studuel : notes pour la vérification Apple (règle 2.1, refus du 19/11/2026)

À coller dans App Store Connect → Studuel → version 1.0 → « Informations sur la revue de l'app » → **Notes**.
Identifiant et mot de passe du compte démo dans les champs prévus (`demo.playstore@studuel.app`, mot de
passe dans `Documents/cles/studuel-compte-demo-MOTDEPASSE.txt`), jamais dans les notes.
La vidéo se joint dans le même bloc (« Pièce jointe »).

**Avant de renvoyer** : le site déployé avec `lib/natif/`, les migrations 619 (signaler / bloquer),
620 et 621 exécutées, un nouveau build Codemagic, et la liste de tests de `docs/app-store.md`
déroulée sur TestFlight. Sinon « Signaler » et « Bloquer » répondent « bientôt disponible » devant Apple.

**Vidéo à filmer sur iPhone (2 à 3 min)** : ouvrir l'app → créer un compte (e-mail) → accueil →
Réviser (un chapitre, un quiz, vibrations) → Défi (un duel) → Marcel (une question, une photo
d'exercice, l'accord IA) → Amis (la fiche d'un joueur → Signaler / Bloquer) → Moi → Mon compte →
Rappels → « Supprimer mon compte » (écrire SUPPRIMER, confirmer). Puis se connecter avec le compte
démo pour montrer le contenu ouvert de Studuel+, sans aucun achat.

---

```
Hello, thank you for the review. Here is the information requested under Guideline 2.1.

1. SCREEN RECORDING
Attached: a recording made on a physical iPhone running the latest iOS, starting from app launch: account registration (email), revision quiz, duel, Marcel (AI study assistant, with photo of an exercise), friends/league with Report and Block, account deletion (Me > My account > Delete my account), and login with the demo account.
- Account deletion: Me > My account > "Supprimer mon compte" (type SUPPRIMER and confirm). Everything is erased immediately.
- User-generated content: nickname, avatar, league and duels between players; Marcel answers. Every player profile has "Signaler" (report) and "Bloquer" (block); Marcel answers can be reported. Reports are reviewed by us within 24 hours. Nicknames and first names go through a profanity filter.
- Paid content: the iOS app sells nothing. There is no In-App Purchase, no price and no link to an external purchase. The demo account is a standard free account, exactly what a new user gets on iPhone; reserved content only says "Ce contenu n'est pas ouvert sur ton compte" and does not invite to buy anything.

2. PURPOSE AND AUDIENCE
Studuel is a gamified revision app for French-speaking students, from middle school (age 11+) to university. Students revise the French national curriculum with short quizzes, lessons, past exam papers (annales) and revision sheets, earn points, play duels and leagues with friends, and ask Marcel, an AI assistant, to explain a lesson or check an exercise. The problem it solves: making daily revision regular and motivating instead of a chore.

3. HOW TO USE IT
Demo account: credentials are in the "Sign-in information" fields. Log in with email; the class is already set.
- Réviser: choose a subject and chapter, read the lesson, take the quiz.
- Défi: play a duel, or create a room and share its code with a friend.
- Marcel: ask a question, or take a photo of an exercise (camera permission is requested, in French). Before the first AI use, the app asks for consent.
- Amis: league ranking, invite a friend (share sheet), open a player's card to report or block.
- Moi > Mon compte: reminders (daily local notification at 6:30 pm), blocked players, account deletion.
Native features: haptics on answers, local daily reminder, iOS share sheet, camera and microphone (oral practice).

4. EXTERNAL SERVICES
- Supabase: authentication (email only) and database (servers in Frankfurt).
- Vercel: hosting of the web service the app loads.
- Cloudflare: storage of revision sheets (PDF).
- DeepSeek: Marcel's text answers and exercise corrections (no name or email sent).
- OpenAI: reading photos sent to Marcel (no name or email sent).
- Google Gemini: drawing the avatar from a chosen description.
- Apple local notifications for reminders (no push server).
No payment processor and no advertising in the iOS app.

5. REGIONAL DIFFERENCES
The app works the same in every region. Content follows the French school curriculum and the interface is in French. Mainland China is excluded from distribution.

6. REGULATED INDUSTRY / THIRD-PARTY MATERIAL
Not a regulated service. Lessons and quizzes are written by us. Past exam papers are official French national exam subjects published by the Ministry of Education, reproduced with their source.

Thank you,
Lucas Potier
```
