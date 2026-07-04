declare global {
  interface Window {
    /** Lenis instance exposed for programmatic smooth scrolling (anchor nav). */
    __lenis?: import("lenis").default;
  }
}

export {};
