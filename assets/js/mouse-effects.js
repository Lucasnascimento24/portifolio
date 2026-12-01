
import {
    Trail,
    Spotlight,
    Tilt
} from "https://esm.sh/mouse-animations";

// Rasto discreto do cursor
const trail = new Trail({
    color: "#ffffff",
    size: 3,
    length: 12,
    decay: 0.07,
    blur: 2
});

// Brilho nos cartões
const spotlight = new Spotlight({
    selector: ".gallery-item, .education-card, .contact-card",
    color: "rgba(255,255,255,0.12)",
    size: 220
});

// Profundidade 3D nos cartões
const tilt = new Tilt({
    selector: ".gallery-item, .education-card, .contact-card",
    maxTilt: 5,
    perspective: 1000,
    ease: 0.12,
    glare: true
});

// Desativar efeitos em dispositivos sem rato
if (
    window.matchMedia("(hover: none), (pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    trail.destroy();
    spotlight.destroy();
    tilt.destroy();
}
