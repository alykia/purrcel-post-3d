/**
 * Gear and form extras worn by cats: antennas, bat wings, cloak, armour (plate + helmet),
 * crown, vampire fangs, robot bolts, ghost wisp.
 *
 * If a themed kit model provides `gear_<name>` (Astra's world kits), that mesh is used;
 * otherwise a small code-built stand-in in the same candy style. Each is sized for the medium
 * cat and placed on the matching attachment empty (the rig scales it per size).
 */
import * as THREE from 'three';
import { CatAttrs } from '../../scripts/DATA_Cats';
import { model, namedRoot } from './assets';

const mats = new Map<string, THREE.MeshStandardMaterial>();
function mat(color: string, rough = 0.38, metal = 0, emissive?: string): THREE.MeshStandardMaterial {
    const k = `${color}|${rough}|${metal}|${emissive ?? ''}`;
    let m = mats.get(k);
    if (!m) {
        m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
        if (emissive) {
            m.emissive.set(emissive);
            m.emissiveIntensity = 0.9;
        }
        mats.set(k, m);
    }
    return m;
}

const KIT_FOR: Record<string, string[]> = {
    antenna: ['space-kit'],
    wings: ['gothic-kit'],
    cloak: ['gothic-kit'],
    fangs: ['gothic-kit'],
    ghostTail: ['gothic-kit'],
    robotBits: ['robots-kit'],
    armour: ['medieval-kit'],
    helmet: ['medieval-kit'],
    crown: ['medieval-kit'],
};

function fromKit(name: string): THREE.Object3D | null {
    for (const kit of KIT_FOR[name] ?? []) {
        const g = model(kit);
        const o = g ? namedRoot(g, `gear_${name}`) : null;
        if (o) {
            const c = o.clone(true);
            c.position.set(0, 0, 0);
            return c;
        }
    }
    return null;
}

function tag(o: THREE.Object3D): THREE.Object3D {
    o.traverse((n) => {
        n.userData.gear = true;
        if ((n as THREE.Mesh).isMesh) n.castShadow = true;
    });
    return o;
}

export function gearMesh(kind: string, a: CatAttrs): THREE.Object3D {
    const g = new THREE.Group();
    const kitName = kind === 'armour' ? 'armour' : kind;
    const kitObj = fromKit(kitName);
    if (kitObj) {
        g.add(kitObj);
        if (kind === 'wings') {
            const l = kitObj.getObjectByName('wing_L');
            const r = kitObj.getObjectByName('wing_R');
            if (l && r) g.userData.flap = [l, r];
        }
        return tag(g);
    }
    switch (kind) {
        case 'antenna': {
            for (const s of [-1, 1]) {
                const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.16, 8), mat('#8a63cc'));
                stalk.position.set(s * 0.07, 0.07, 0);
                stalk.rotation.z = -s * 0.35;
                const ball = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), mat('#fff3a0', 0.3, 0, '#ffe066'));
                ball.position.set(s * 0.1, 0.15, 0);
                g.add(stalk, ball);
            }
            break;
        }
        case 'wings': {
            const shape = new THREE.Shape();
            shape.moveTo(0, 0);
            shape.quadraticCurveTo(0.12, 0.16, 0.26, 0.12);
            shape.quadraticCurveTo(0.22, 0.06, 0.24, 0.0);
            shape.quadraticCurveTo(0.18, 0.02, 0.16, -0.05);
            shape.quadraticCurveTo(0.1, -0.01, 0.07, -0.07);
            shape.quadraticCurveTo(0.04, -0.02, 0, 0);
            const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 10 });
            const m = mat('#5a2a4a', 0.45);
            const pivL = new THREE.Group();
            const wl = new THREE.Mesh(geo, m);
            pivL.add(wl);
            const pivR = new THREE.Group();
            const wr = new THREE.Mesh(geo, m);
            wr.scale.x = -1;
            pivR.add(wr);
            pivL.position.set(0.06, 0, 0);
            pivR.position.set(-0.06, 0, 0);
            g.add(pivL, pivR);
            g.userData.flap = [pivL, pivR];
            break;
        }
        case 'cloak': {
            const geo = new THREE.CylinderGeometry(0.17, 0.3, 0.3, 24, 1, true, Math.PI * 0.55, Math.PI * 0.9);
            const outer = new THREE.Mesh(geo, mat('#7a1f3d', 0.55));
            outer.material = outer.material.clone();
            (outer.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
            outer.position.set(0, -0.08, 0.08);
            outer.rotation.y = Math.PI;
            const collar = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 10, 24, Math.PI), mat('#e8455f', 0.4));
            collar.rotation.x = -Math.PI / 2;
            collar.rotation.z = Math.PI;
            collar.position.set(0, 0.03, 0.12);
            const gem = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 10), mat('#ffd24a', 0.25, 0.3));
            gem.position.set(0, 0.0, 0.26);
            g.add(outer, collar, gem);
            break;
        }
        case 'armour': {
            const plate = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.4), mat('#d7dee8', 0.28, 0.65));
            plate.material = plate.material.clone();
            (plate.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
            plate.scale.set(1.45, 1.1, 1.35);
            plate.position.set(0, 0.02, 0.03);
            const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.015, 3), mat('#ffcf4a', 0.3, 0.4));
            shield.rotation.set(Math.PI / 2, 0, Math.PI);
            shield.position.set(0, 0.0, 0.29);
            g.add(plate, shield);
            break;
        }
        case 'helmet': {
            const dome = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), mat('#d7dee8', 0.28, 0.65));
            dome.scale.set(1.2, 0.8, 1.1);
            dome.position.y = -0.06;
            const plume = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), mat('#ff5a6a', 0.5));
            plume.scale.set(0.6, 1.2, 1.4);
            plume.position.set(0, 0.07, -0.02);
            g.add(dome, plume);
            break;
        }
        case 'crown': {
            const band = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.09, 0.06, 20, 1, true), mat('#ffcc33', 0.25, 0.75));
            band.material = band.material.clone();
            (band.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
            band.position.y = 0.02;
            g.add(band);
            for (let i = 0; i < 5; i++) {
                const a = (i / 5) * Math.PI * 2;
                const spike = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.06, 8), mat('#ffcc33', 0.25, 0.75));
                spike.position.set(Math.cos(a) * 0.085, 0.075, Math.sin(a) * 0.085);
                const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), mat(i % 2 ? '#ff4d6d' : '#5ad1ff', 0.2));
                jewel.position.set(Math.cos(a) * 0.088, 0.03, Math.sin(a) * 0.088);
                g.add(spike, jewel);
            }
            g.rotation.z = 0.12;
            break;
        }
        case 'fangs': {
            for (const s of [-1, 1]) {
                const f = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.035, 8), mat('#ffffff', 0.3));
                f.rotation.x = Math.PI;
                f.position.set(s * 0.025, -0.045, 0.01);
                g.add(f);
            }
            break;
        }
        case 'robotBits': {
            const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 8), mat('#9aa6b8', 0.3, 0.7));
            stalk.position.y = 0.03;
            const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.03, 14, 10), mat('#ff9a3c', 0.3, 0, '#ff9a3c'));
            bulb.position.y = 0.09;
            g.add(stalk, bulb);
            for (const s of [-1, 1]) {
                const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 12), mat('#9aa6b8', 0.3, 0.7));
                bolt.rotation.z = Math.PI / 2;
                bolt.position.set(s * 0.24, -0.2, 0.05);
                g.add(bolt);
            }
            break;
        }
        case 'ghostTail': {
            const wisp = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.22, 16), mat('#efeaff', 0.4, 0, '#cfc4ff'));
            wisp.rotation.x = -Math.PI / 2 - 0.4;
            wisp.position.set(0, -0.06, -0.06);
            g.add(wisp);
            break;
        }
    }
    return tag(g);
}
