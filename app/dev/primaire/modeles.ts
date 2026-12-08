import anglaisCm2 from '@/scripts/contenu/anglais-cm2.mjs'
import anglaisCp from '@/scripts/contenu/anglais-cp.mjs'
import francaisCm2a from '@/scripts/contenu/francais-cm2-a.mjs'
import francaisCm2c from '@/scripts/contenu/francais-cm2-c.mjs'
import francaisCpa from '@/scripts/contenu/francais-cp-a.mjs'
import francaisCpb from '@/scripts/contenu/francais-cp-b.mjs'
import histoireCm2a from '@/scripts/contenu/histoire-geo-cm2-a.mjs'
import mathsCm1a from '@/scripts/contenu/maths-cm1-a.mjs'
import mathsCm2a from '@/scripts/contenu/maths-cm2-a.mjs'
import mathsCm2 from '@/scripts/contenu/maths-cm2.mjs'
import mathsCpa from '@/scripts/contenu/maths-cp-a.mjs'
import mathsCpb from '@/scripts/contenu/maths-cp-b.mjs'
import mathsCp from '@/scripts/contenu/maths-cp.mjs'
import sciencesCm2a from '@/scripts/contenu/sciences-cm2-a.mjs'
import sciencesCm2b from '@/scripts/contenu/sciences-cm2-b.mjs'

// Les chapitres qu'on relit en dev : ?classe=cm2a&n=3 (le quatrième du module).
const MODELES = {
  cp: { classe: 'CP', mod: mathsCp },
  cpa: { classe: 'CP', mod: mathsCpa },
  cpb: { classe: 'CP', mod: mathsCpb },
  cm1a: { classe: 'CM1', mod: mathsCm1a },
  cm2: { classe: 'CM2', mod: mathsCm2 },
  cm2a: { classe: 'CM2', mod: mathsCm2a },
  frcpa: { classe: 'CP', mod: francaisCpa },
  frcpb: { classe: 'CP', mod: francaisCpb },
  fr2a: { classe: 'CM2', mod: francaisCm2a },
  fr2c: { classe: 'CM2', mod: francaisCm2c },
  sc2a: { classe: 'CM2', mod: sciencesCm2a },
  sc2b: { classe: 'CM2', mod: sciencesCm2b },
  hg2a: { classe: 'CM2', mod: histoireCm2a },
  angcp: { classe: 'CP', mod: anglaisCp },
  ang2: { classe: 'CM2', mod: anglaisCm2 },
}

export function modelePrimaire(classe: string | undefined, n?: string) {
  const cle = (classe && classe in MODELES ? classe : 'cp') as keyof typeof MODELES
  const { classe: niveau, mod } = MODELES[cle]
  const chapitres = mod.blocs[0].chapitres
  const chapitre = chapitres[Number(n) || 0] ?? chapitres[0]
  return { cle: n ? `${cle}&n=${n}` : cle, classe: niveau, matiere: { nom: mod.nom, slug: mod.slug }, chapitre }
}
