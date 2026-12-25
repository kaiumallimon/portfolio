// global.d.ts
export {};

declare module "three";
declare module "ogl";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    __PRELOADER_ACTIVE__?: boolean;
  }
}
