/**
 * animation-config.ts — Configuración centralizada de animaciones.
 * Define constantes para duraciones, easings y viewport margins para asegurar consistencia
 * en toda la experiencia de usuario del Centro AYRE.
 */

export const ANIMATION_DURATION = {
    fast: 0.3,
    base: 0.5,
    slow: 0.7,
    xSlow: 1.0,
};

export const ANIMATION_EASING = {
    /** Ease-out suave y premium (Apple-like) */
    smooth: [0.16, 1, 0.3, 1] as [number, number, number, number],
    /** Ease-in-out estándar */
    standard: [0.4, 0, 0.2, 1] as [number, number, number, number],
    /** Spring elástico para elementos interactivos o pop */
    spring: [0.175, 0.885, 0.32, 1.275] as [number, number, number, number],
    /** Fade suave lineal */
    linear: "linear",
};

export const VIEWPORT_MARGIN = {
    /** Activa la animación cuando el elemento está casi en pantalla */
    default: "-50px",
    /** Activa la animación mucho antes de que entre al viewport */
    early: "200px",
    /** Activa la animación solo cuando el elemento está bien centrado */
    late: "-150px",
};

export default {
    DURATION: ANIMATION_DURATION,
    EASING: ANIMATION_EASING,
    MARGIN: VIEWPORT_MARGIN,
};
