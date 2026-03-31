import type { Lang } from "@/i18n/translations";

export const productCardDetails = {
  ru: {
    "05l": {
      price: "70 ₽ / бутылка",
      delivery: "Доставка день в день",
      specs: ["Негазированная", "Премиальное стекло", "Идеально к подаче"],
    },
    "15l": {
      price: "55 ₽ / бутылка",
      delivery: "При заказе от 6 шт. - выгоднее",
      specs: ["Негазированная", "ПЭТ-упаковка", "Оптимально на каждый день"],
    },
    "5l": {
      price: "110 ₽ / бутылка",
      delivery: "Доставка до двери",
      specs: ["Негазированная", "Семейный формат", "Удобно для кухни и дома"],
    },
    "19l": {
      price: "220 ₽ / бутыль",
      delivery: "Бесплатно от 2 бутылей",
      specs: ["Для кулеров", "Поликарбонат", "Обменная тара"],
    },
  },
  ab: {
    "05l": {
      price: "70 ₽ / бутиль",
      delivery: "Аиасра амш аҽны",
      specs: ["Газда змаӡам", "Премиум-аӡааш", "Аԥшшәыргыларазы ианаало"],
    },
    "15l": {
      price: "55 ₽ / бутиль",
      delivery: "6 рхаҿсреи еиҳа иманшәало",
      specs: ["Газда змаӡам", "ПЭТ-упаковка", "Аҽныктәи ахархәаразы"],
    },
    "5l": {
      price: "110 ₽ / бутиль",
      delivery: "Аҩныҟа аиасра",
      specs: ["Газда змаӡам", "Аҭаацәара формат", "Аҩны, акухня азы иманшәало"],
    },
    "19l": {
      price: "220 ₽ / бутиль",
      delivery: "2 бутиль инаркны ихәыда-ԥсада",
      specs: ["Акулер азы", "Поликарбонат", "Аҭаҭын ԥсахра"],
    },
  },
} as const;

export type ProductCardId = keyof (typeof productCardDetails)["ru"];

export function getProductCardDetails(lang: Lang, id: string) {
  return productCardDetails[lang][id as ProductCardId];
}
