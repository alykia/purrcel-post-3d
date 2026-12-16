/**
 * DATA_Cats
 * ---------
 * Cat attributes and how each value looks:
 *   colour, size, fluffy fur, a character form (vampire, ghost, skeleton, robot) and gear
 *   (antenna, wings, cloak, armour, crown) that themed machines add.
 * Adding a colour = add it to CatColor, COLORS, COLOR_LABEL and CAT_PALETTES (and a world palette).
 */

export type CatColor = 'white' | 'orange' | 'black' | 'grey' | 'green' | 'purple' | 'pink' | 'blue' | 'red';
export type CatSize = 'small' | 'medium' | 'large';
export type CatForm = 'vampire' | 'ghost' | 'skeleton' | 'robot';
export type Gear = 'antenna' | 'wings' | 'cloak' | 'armour' | 'crown';

/** Every colour (the first three are the classic set old levels were made with). */
export const COLORS: CatColor[] = ['white', 'orange', 'black', 'grey', 'green', 'purple', 'pink', 'blue', 'red'];
/** Paint palette of levels that do not set their own. */
export const CLASSIC_COLORS: CatColor[] = ['white', 'orange', 'black'];
export const SIZES: CatSize[] = ['small', 'medium', 'large'];
export const FORMS: CatForm[] = ['vampire', 'ghost', 'skeleton', 'robot'];
/** What the Supernatural Converter can be set to. */
export const SPOOKY_FORMS: CatForm[] = ['vampire', 'ghost', 'skeleton'];
export const GEARS: Gear[] = ['antenna', 'wings', 'cloak', 'armour', 'crown'];

export interface CatAttrs {
    color: CatColor;
    size: CatSize;
    /** Fluffy fur (from the Fluffifier). Missing = smooth. */
    fluffy?: boolean;
    /** Character form. Missing = an ordinary cat. */
    form?: CatForm;
    /** Gear worn, in GEARS order, no repeats. Missing / empty = none. */
    gear?: Gear[];
}

export const COLOR_LABEL: Record<CatColor, string> = {
    white: 'White',
    orange: 'Orange',
    black: 'Black',
    grey: 'Grey',
    green: 'Green',
    purple: 'Purple',
    pink: 'Pink',
    blue: 'Blue',
    red: 'Red',
};
export const SIZE_LABEL: Record<CatSize, string> = { small: 'Small', medium: 'Medium', large: 'Large' };
export const FORM_LABEL: Record<CatForm, string> = { vampire: 'Vampire', ghost: 'Ghost', skeleton: 'Skeleton', robot: 'Robot' };
export const GEAR_LABEL: Record<Gear, string> = { antenna: 'antennas', wings: 'wings', cloak: 'a cloak', armour: 'armour', crown: 'a crown' };

export function hasGear(a: CatAttrs, g: Gear): boolean {
    return !!a.gear && a.gear.includes(g);
}

/** The attrs with one more piece of gear (kept in GEARS order). */
export function withGear(a: CatAttrs, g: Gear): CatAttrs {
    const gear = GEARS.filter((x) => x === g || hasGear(a, x));
    return { ...a, gear };
}

/** A stable text key for the cat's looks (same key = same cat). */
export function catKey(a: { color: string; size: string; fluffy?: boolean; form?: string; gear?: string[] }): string {
    return `${a.color}|${a.size}|${a.fluffy ? 'f' : ''}|${a.form ?? ''}|${(a.gear ?? []).join('+')}`;
}

/** Copy of the attrs without empty optional fields (so equal cats serialise the same). */
export function cleanAttrs<T extends CatAttrs>(a: T): T {
    const out = { ...a };
    if (!out.fluffy) delete out.fluffy;
    if (!out.form) delete out.form;
    if (!out.gear || out.gear.length === 0) delete out.gear;
    return out;
}

/** One step bigger; large stays large. */
export function sizeUp(s: CatSize): CatSize {
    const i = SIZES.indexOf(s);
    return SIZES[Math.min(SIZES.length - 1, i + 1)];
}

/** One step smaller; small stays small. */
export function sizeDown(s: CatSize): CatSize {
    const i = SIZES.indexOf(s);
    return SIZES[Math.max(0, i - 1)];
}

export function sameCat(a: CatAttrs, b: CatAttrs): boolean {
    return catKey(a) === catKey(b);
}

export function describeCat(a: CatAttrs, withSize = true): string {
    const words: string[] = [];
    if (withSize) words.push(SIZE_LABEL[a.size].toLowerCase());
    if (a.fluffy) words.push('fluffy');
    words.push(COLOR_LABEL[a.color].toLowerCase());
    if (a.form) words.push(FORM_LABEL[a.form].toLowerCase());
    let s = words.join(' ');
    s = s[0].toUpperCase() + s.slice(1);
    if (a.gear?.length) {
        const g = a.gear.map((x) => GEAR_LABEL[x]);
        s += ' with ' + (g.length > 1 ? g.slice(0, -1).join(', ') + ' and ' + g[g.length - 1] : g[0]);
    }
    return s;
}

export interface CatPalette {
    fur: string;
    furShade: string;
    muzzle: string;
    stripe: string | null;
    outline: string;
    earInner: string;
    eye: string;
    /** Iris colour (black cats get yellow eyes so their faces read). */
    iris: string | null;
    nose: string;
    blush: string;
}

export const CAT_PALETTES: Record<CatColor, CatPalette> = {
    white: {
        fur: '#ffffff',
        furShade: '#e6e6ee',
        muzzle: '#ffffff',
        stripe: null,
        outline: '#5b4639',
        earInner: '#ffc4c8',
        eye: '#3a2c2a',
        iris: null,
        nose: '#ff9aa6',
        blush: 'rgba(255,140,150,0.45)',
    },
    orange: {
        fur: '#f8a54f',
        furShade: '#e48a35',
        muzzle: '#ffe0b8',
        stripe: '#d9732a',
        outline: '#6b3d1f',
        earInner: '#ffc0a8',
        eye: '#3a2620',
        iris: null,
        nose: '#ff8f8a',
        blush: 'rgba(255,110,110,0.4)',
    },
    black: {
        fur: '#3e3747',
        furShade: '#2c2633',
        muzzle: '#585064',
        stripe: null,
        outline: '#1c1820',
        earInner: '#8a6a7e',
        eye: '#16131a',
        iris: '#ffd84a',
        nose: '#e28aa0',
        blush: 'rgba(255,120,160,0.28)',
    },
    // a clear, cool mid grey: well below white, well above black
    grey: pal('#8b8f9d', '#6f7382', '#c9ccd6', '#565a69', '#363945', '#f3b3bd'),
    green: pal('#9fdc8a', '#7fc06c', '#e2f7d6', '#6aad5a', '#2f5a2a', '#ffc0b0'),
    purple: pal('#b892f2', '#9b75dc', '#eadcff', '#8a63cc', '#40295f', '#ffc0e0'),
    pink: pal('#ffaccb', '#f08db0', '#ffe4ee', '#e57aa2', '#6a2c45', '#ffd0dc'),
    blue: pal('#8fc4f5', '#6fa7e0', '#dcedff', '#5f95d0', '#24426a', '#ffc4d0'),
    red: pal('#e8706a', '#cc5652', '#ffd6cc', '#b8443f', '#5a1f1d', '#ffb0b0'),
};

function pal(fur: string, furShade: string, muzzle: string, stripe: string, outline: string, earInner: string): CatPalette {
    return { fur, furShade, muzzle, stripe, outline, earInner, eye: '#2e2224', iris: null, nose: '#ff8f9a', blush: 'rgba(255,120,140,0.35)' };
}

/** Overall drawing scale per size (relative to a cell). */
export const SIZE_SCALE: Record<CatSize, number> = { small: 0.64, medium: 0.82, large: 1.0 };
/** Extra body width per size: large cats are visibly chonky. */
export const SIZE_WIDTH: Record<CatSize, number> = { small: 1.0, medium: 1.06, large: 1.34 };
