/**
 * Shared 3D colours and materials (soft matte candy plastic).
 */
import * as THREE from 'three';
import { PAINT_SWATCH } from '../machineArt';

export const PAINT_HEX = PAINT_SWATCH;
export const PORTAL_HEX = ['#a66bff', '#ff8fbf', '#5fd0ff', '#ffc94a'];
/** Start cushion / box tag colours (match the 2D HUD). */
export const PAD_HEX = ['#ff9ec2', '#8ec5ff', '#9be29b', '#ffd36b'];

const cache = new Map<string, THREE.MeshStandardMaterial>();

/** A soft, slightly glossy toy-plastic material (cached by its settings). */
export function softMat(color: string, rough = 0.42, metal = 0, emissive?: string): THREE.MeshStandardMaterial {
    const k = `${color}|${rough}|${metal}|${emissive ?? ''}`;
    let m = cache.get(k);
    if (!m) {
        m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
        if (emissive) {
            m.emissive.set(emissive);
            m.emissiveIntensity = 0.7;
        }
        cache.set(k, m);
    }
    return m;
}
