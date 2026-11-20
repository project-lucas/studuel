import { describe, expect, it } from 'vitest'
import {
  AUTRES_PRENOM,
  AUTRES_PSEUDO,
  LETTRES_LATINES,
  PRENOM_MAX,
  PSEUDO_MAX,
  PSEUDO_MIN,
  canoniser,
  horsAlphabet,
  pseudoBienForme,
} from './alphabet'
import { migrationSql } from '@/lib/migrations-lecture'

const sql621 = migrationSql('621_noms_proteges.sql')

/** Le corps d'une fonction dans un fichier SQL : de son CREATE jusqu'au `$$;` qui la ferme. */
function corps(sql: string, nom: string): string {
  // `CREATE OR REPLACE`, ou `CREATE` seul après un DROP (la 374 et la 621 pour
  // `duel_replay_opponents`, dont le type de retour a changé).
  const debut = Math.max(
    sql.indexOf(`CREATE OR REPLACE FUNCTION public.${nom}(`),
    sql.indexOf(`CREATE FUNCTION public.${nom}(`),
  )
  expect(debut, `fonction ${nom} introuvable`).toBeGreaterThanOrEqual(0)
  const fin = sql.indexOf('\n$$;', debut)
  return sql.slice(debut, fin).replace(/\r\n/g, '\n')
}

describe('LETTRES_LATINES', () => {
  it('contient l’alphabet, les accents du français et de ses voisins, Œ et œ', () => {
    for (const c of 'AZazÀÉÈÊËÎÏÔÖÙÛÜÇàéèêëîïôöùûüçñÑøØåÅßÿŒœ') expect(LETTRES_LATINES).toContain(c)
  })

  it('ne contient ni chiffre, ni signe, ni « × », ni « ÷ », ni lettre d’une autre écriture', () => {
    for (const c of '0 9_-\'×÷оοａ​') expect(LETTRES_LATINES).not.toContain(c)
    expect(new Set(LETTRES_LATINES).size).toBe(LETTRES_LATINES.length)
  })
})

describe('canoniser', () => {
  it('rend les lettres pleine largeur à des lettres ordinaires et retire les espaces autour', () => {
    expect(canoniser('  Ｌｕｃａｓ ')).toBe('Lucas')
    expect(canoniser('Zoé')).toBe('Zoé')
  })
})

describe('horsAlphabet', () => {
  it('accepte les lettres latines et les signes permis', () => {
    expect(horsAlphabet('Chloé_77', AUTRES_PSEUDO)).toBe(false)
    expect(horsAlphabet('Jean-Luc D\'Artagnan', AUTRES_PRENOM)).toBe(false)
  })

  it('refuse une lettre cyrillique, grecque, un signe invisible, un chiffre dans un prénom', () => {
    expect(horsAlphabet('Lucаs', AUTRES_PSEUDO)).toBe(true)
    expect(horsAlphabet('Nikοs', AUTRES_PSEUDO)).toBe(true)
    expect(horsAlphabet('Lu​cas', AUTRES_PSEUDO)).toBe(true)
    expect(horsAlphabet('Lucas77', AUTRES_PRENOM)).toBe(true)
    expect(horsAlphabet('D\'Artagnan', AUTRES_PSEUDO)).toBe(true)
  })
})

describe('pseudoBienForme', () => {
  it('3 à 16 caractères de l’alphabet du pseudo', () => {
    expect(pseudoBienForme('Léa')).toBe(true)
    expect(pseudoBienForme('ab')).toBe(false)
    expect(pseudoBienForme('a'.repeat(PSEUDO_MAX))).toBe(true)
    expect(pseudoBienForme('a'.repeat(PSEUDO_MAX + 1))).toBe(false)
    expect(pseudoBienForme('Luсas')).toBe(false)
  })
})

describe('la migration 621 — la base porte le MÊME alphabet', () => {
  it('lettres_latines() est LETTRES_LATINES, lettre pour lettre', () => {
    expect(sql621).toContain(`SELECT '${LETTRES_LATINES}'::text;`)
  })

  it('pseudo_valide : mêmes bornes, mêmes signes que le pseudo de l’app', () => {
    const f = corps(sql621, 'pseudo_valide')
    expect(f).toContain(`char_length(p_pseudo) BETWEEN ${PSEUDO_MIN} AND ${PSEUDO_MAX}`)
    expect(f).toContain(`public.lettres_latines() || '${AUTRES_PSEUDO}'`)
  })

  it('le déclencheur : mêmes signes que le prénom de l’app, même longueur, nettoie sans refuser', () => {
    const f = corps(sql621, 'profiles_noms_propres')
    // espace, tiret, apostrophe droite (doublée en SQL), apostrophe courbe U+2019
    expect(AUTRES_PRENOM).toBe(' -\'’')
    expect(f).toContain(`public.lettres_latines() || ' -''' || chr(8217)`)
    expect(f).toContain(`, ${PRENOM_MAX})`)
    // Un seul refus, et il ne porte que sur le pseudo : le prénom ne bloque jamais une inscription.
    expect(f.match(/RAISE EXCEPTION/g)).toHaveLength(1)
    expect(f).toContain('NOT public.pseudo_valide(NEW.gamertag)')
    // Seulement quand la valeur change : l'existant et la remise à NULL passent.
    expect(f).toContain('NEW.gamertag IS DISTINCT FROM OLD.gamertag')
    expect(f).toContain('NEW.full_name IS DISTINCT FROM OLD.full_name')
  })

  it('retire à l’élève le droit d’écrire son pseudo et son prénom par l’API', () => {
    expect(sql621).toContain('REVOKE UPDATE (gamertag, full_name) ON public.profiles FROM PUBLIC, anon, authenticated;')
    expect(sql621).not.toMatch(/GRANT\s+UPDATE/)
  })
})

describe('la migration 621 — les fonctions recopiées ne changent que par le blocage', () => {
  const cas: { nom: string; origine: string; ajout: string }[] = [
    {
      nom: 'join_live_duel',
      origine: '046_duels_live.sql',
      ajout:
        '  -- 621 : bloqué dans un sens ou l\'autre → comme une salle introuvable.\n' +
        '  IF public.joueur_blocage_existe(v_user, v_duel.host_id) THEN RETURN NULL; END IF;\n',
    },
    {
      nom: 'join_coop',
      origine: '080_coop.sql',
      ajout:
        '  -- 621 : bloqué dans un sens ou l\'autre → comme une salle introuvable.\n' +
        '  IF public.joueur_blocage_existe(v_user, v_sess.host_id) THEN RETURN NULL; END IF;\n',
    },
    {
      nom: 'duel_replay_opponents',
      // La 374 a redéfini la 351 (colonne `created_at`) : c'est ELLE la dernière.
      origine: '374_charge_et_course.sql',
      ajout:
        '    -- 621 : jamais la trace d\'un joueur bloqué (dans un sens ou l\'autre).\n' +
        '    AND NOT EXISTS (\n' +
        '      SELECT 1 FROM public.joueur_blocages b\n' +
        '       WHERE (b.bloqueur_id = auth.uid() AND b.bloque_id = r.user_id)\n' +
        '          OR (b.bloqueur_id = r.user_id AND b.bloque_id = auth.uid())\n' +
        '    )\n',
    },
    {
      nom: 'claim_referral',
      origine: '183_gemmes_parrainage_squad.sql',
      ajout:
        '  -- 621 : pas de parrainage (ni de gemmes, ni d\'amitié) entre deux joueurs\n' +
        '  -- dont l\'un a bloqué l\'autre. Même réponse qu\'un code inconnu.\n' +
        '  IF public.joueur_blocage_existe(v_user, v_referrer) THEN RETURN \'not_found\'; END IF;\n\n',
    },
  ]

  it.each(cas)('$nom = sa définition de $origine + la vérification', ({ nom, origine, ajout }) => {
    const neuf = corps(sql621, nom)
    expect(neuf).toContain(ajout)
    expect(neuf.replace(ajout, '')).toBe(corps(migrationSql(origine), nom))
  })

  it('refuse de s’exécuter avant la 619', () => {
    expect(sql621).toContain("to_regprocedure('public.joueur_blocage_existe(uuid, uuid)') IS NULL")
  })
})
