# LES POSES DE COMBAT D'UN PROF-BOSS (12/11/2026) — lib/combat/combattants.ts.
#
# Les poses sortent de Google Flow (projet « Studuel - Combat des boss »,
# Nano Banana Pro) sur un fond MAGENTA pur, une pose par image carrée. Ce
# script les détoure et les pose TOUTES sur le même cadre : même hauteur de
# personnage, pieds sur la même ligne, centrés sur le corps. Dans la lice, la
# bascule d'une pose à l'autre ne fait donc jamais grandir ni rapetisser le
# boss — même quand le super l'entoure d'un tourbillon plus large que lui.
#
#   python scripts/boss-combat-poses.py <bossId> <dossier source> garde=garde-1.jpg attaque=c15.jpg ...
#
# Poses reconnues : garde, attaque, super, touche, victoire, et les deux poses
# FIXES de l'écran de fin (moqueur : il nous a eus, decu : on l'a eu) — images
# Flow — et ko=<webp détouré existant> (posé plus bas, assis). Pour ajouter une
# pose sans refaire les autres : ref=<la garde d'origine> au lieu de garde=
# (elle donne la taille du personnage et n'est pas réécrite). Sortie :
# public/images/combat/boss/<bossId>-v2/<pose>.webp, 640 px de haut.
#
# La HAUTEUR DU PERSONNAGE (référence) est celle de la garde : le haut de sa
# tête au bas de ses bottes, mesurés sur la plus grande tache du dessin.

import sys
from pathlib import Path

import numpy as np
from PIL import Image

RACINE = Path(__file__).resolve().parent.parent
HAUTEUR_SORTIE = 640
QUALITE = 80
# Le cadre : hauteur = 1,22 × le personnage debout (la place d'un livre levé,
# d'un tourbillon) ; largeur = 0,92 × la hauteur.
MARGE_HAUT = 1.22
RAPPORT = 0.92
# Le K.O. (assis) fait 74 % de la hauteur debout.
KO_RELATIF = 0.74
# Écart de magenta (min(r, b) − g) : au-dessus de PLEIN c'est du fond, entre BORD et PLEIN un bord adouci.
PLEIN = 70
BORD = 22


def detourer(chemin: Path) -> np.ndarray:
    """Une image Flow sur magenta → RGBA, bords adoucis, sans reflet rose."""
    im = np.asarray(Image.open(chemin).convert('RGB')).astype(np.int16)
    r, g, b = im[..., 0], im[..., 1], im[..., 2]
    ecart = np.minimum(r, b) - g
    alpha = np.clip((PLEIN - ecart) / (PLEIN - BORD), 0, 1)
    # Le reflet magenta sur les bords : on ramène rouge et bleu vers le vert.
    reflet = np.clip(ecart, 0, None) * (alpha < 1)
    sortie = im.copy()
    sortie[..., 0] = np.clip(r - reflet * 0.9, 0, 255)
    sortie[..., 2] = np.clip(b - reflet * 0.9, 0, 255)
    rgba = np.dstack([sortie.astype(np.uint8), (alpha * 255).astype(np.uint8)])
    return rgba


def boite(rgba: np.ndarray, seuil: int = 200, mini: int = 6):
    """Le cadre utile : lignes et colonnes qui portent au moins `mini` pixels opaques."""
    a = rgba[..., 3] > seuil
    lignes = np.where(a.sum(axis=1) >= mini)[0]
    colonnes = np.where(a.sum(axis=0) >= mini)[0]
    return colonnes[0], lignes[0], colonnes[-1] + 1, lignes[-1] + 1


def centre_du_corps(rgba: np.ndarray) -> float:
    """L'axe du corps : la colonne médiane de la moitié BASSE (les jambes), pas du tourbillon."""
    a = rgba[..., 3] > 200
    x0, y0, x1, y1 = boite(rgba)
    bas = a[(y0 + y1) // 2 : y1]
    poids = bas.sum(axis=0)
    cumul = np.cumsum(poids)
    return float(np.searchsorted(cumul, cumul[-1] / 2))


def poser(rgba: np.ndarray, h_perso: float, echelle: float = 1.0) -> Image.Image:
    """Pose l'image détourée sur le cadre commun, pieds en bas, corps au milieu."""
    x0, y0, x1, y1 = boite(rgba)
    cadre_h = int(round(h_perso * MARGE_HAUT))
    cadre_l = int(round(cadre_h * RAPPORT))
    image = Image.fromarray(rgba)
    cx = centre_du_corps(rgba)
    if echelle != 1.0:
        image = image.resize((round(image.width * echelle), round(image.height * echelle)), Image.LANCZOS)
        x0, y0, x1, y1, cx = (v * echelle for v in (x0, y0, x1, y1, cx))
    cadre = Image.new('RGBA', (cadre_l, cadre_h), (0, 0, 0, 0))
    dx = round(cadre_l / 2 - cx)
    dy = round(cadre_h - 6 - y1)
    cadre.paste(image, (dx, dy), image)
    return cadre.resize((round(cadre_l * HAUTEUR_SORTIE / cadre_h), HAUTEUR_SORTIE), Image.LANCZOS)


def main() -> None:
    boss, dossier, *paires = sys.argv[1:]
    sources = dict(p.split('=', 1) for p in paires)
    base = Path(dossier)
    sortie = RACINE / 'public' / 'images' / 'combat' / 'boss' / f'{boss}-v2'
    sortie.mkdir(parents=True, exist_ok=True)
    reference = sources.pop('ref', None) or sources['garde']
    garde = detourer(base / reference)
    _, gy0, _, gy1 = boite(garde)
    h_perso = gy1 - gy0
    for pose, fichier in sources.items():
        if pose == 'ko':
            rgba = np.asarray(Image.open(RACINE / fichier).convert('RGBA'))
            _, y0, _, y1 = boite(rgba)
            image = poser(rgba, h_perso, echelle=h_perso * KO_RELATIF / (y1 - y0))
        else:
            image = poser(detourer(base / fichier), h_perso)
        image.save(sortie / f'{pose}.webp', 'WEBP', quality=QUALITE, method=6)
        print(f'→ {sortie.relative_to(RACINE)}/{pose}.webp {image.size}')


if __name__ == '__main__':
    main()
