import type { Variants } from "framer-motion"

// framer motion
export const itemsReveal: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
}

export const itemFade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
  },
}

export enum MEDIA_TYPE {
    movie = "movie",
    tv = "tv",
}

export enum LANGUAGE {
    BAHASA_INDONESIA = "BAHASA_INDONESIA",
    BAHASA_MELAYU = "BAHASA_MELAYU",
    DANSK = "DANSK",
    DEUTSCH = "DEUTSCH",
    ENGLISH = "ENGLISH",
    ESPANOL = "ESPANOL",
    FILIPINO = "FILIPINO",
    FRANCAIS = "FRANCAIS",
    HRVATSKI = "HRVATSKI",
    ITALIANO = "ITALIANO",
    HINDI = "HINDI",
    BANGLA = "BANGLA",
    MAGYAR = "MAGYAR",
    NEDERLANDS = "NEDERLANDS",
    NORSK_BOKMAL = "NORSK_BOKMAL",
    POLSKI = "POLSKI",
    PORTUGUES = "PORTUGUES",
    ROMANA = "ROMANA",
    SUOMI = "SUOMI",
    SVENSKA = "SVENSKA",
    TIENG_VIET = "TIENG_VIET",
    TURKCE = "TURKCE",
    CESTINA = "CESTINA",
}
