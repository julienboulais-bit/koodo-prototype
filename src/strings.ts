import type { Locale } from "@/i18n/routing";

/**
 * Copy for the Koodo island, EN + FR. The French strings are the exact ones
 * written into the Figma redesign (file yH85SGBQMqdFmwWh3Ms7Rp) so code and
 * design stay in sync. Consumed via useLocale() in the flow components.
 */

type LineItem = { label: string; amount: string };
type UsageStat = { value: string; label: string };

export type KoodoStrings = {
  chrome: { back: string; openPrototype: string; restart: string };
  home: {
    greeting: string;
    planSubtitle: string;
    notifications: string;
    usageTitle: string;
    renews: string;
    dataValue: string;
    dataCaption: string;
    talk: UsageStat;
    text: UsageStat;
    balanceTitle: string;
    balanceAmount: string;
    balanceDue: string;
    payCta: string;
    tabTitle: string;
    tabSub: string;
    tabAmount: string;
    tabOf: string;
    nav: { home: string; usage: string; bill: string; shop: string; more: string };
  };
  bill: {
    title: string;
    statement: string;
    amount: string;
    due: string;
    breakdownHeading: string;
    items: LineItem[];
    credit: LineItem;
    taxes: LineItem;
    totalLabel: string;
    totalAmount: string;
    payingWith: string;
    card: string;
    change: string;
    cta: string;
  };
  review: {
    title: string;
    amountLabel: string;
    fullBalance: string;
    otherAmount: string;
    customLabel: string;
    upTo: string;
    errorMin: string;
    errorMax: string;
    payVerb: string;
    methodLabel: string;
    card: string;
    change: string;
    autopayTitle: string;
    autopaySub: string;
  };
  confirm: {
    title: string;
    paidWord: string;
    confirmationLabel: string;
    confirmationNo: string;
    dateLabel: string;
    date: string;
    methodLabel: string;
    card: string;
    newBalanceLabel: string;
    done: string;
    viewReceipt: string;
  };
};

const en: KoodoStrings = {
  chrome: { back: "Back", openPrototype: "Open the live prototype", restart: "Restart demo" },
  home: {
    greeting: "Hi, Julien",
    planSubtitle: "Canada-wide • 15 GB plan",
    notifications: "Notifications",
    usageTitle: "Plan usage",
    renews: "Renews in 12 days",
    dataValue: "8.8 GB",
    dataCaption: "left of 15",
    talk: { value: "Unlimited", label: "Talk" },
    text: { value: "Unlimited", label: "Text" },
    balanceTitle: "Account balance",
    balanceAmount: "$56.78",
    balanceDue: "Due May 30",
    payCta: "Pay $56.78",
    tabTitle: "Your Tab",
    tabSub: "Device balance remaining",
    tabAmount: "$240.00",
    tabOf: "of $360.00",
    nav: { home: "Home", usage: "Usage", bill: "Bill", shop: "Shop", more: "More" },
  },
  bill: {
    title: "Bill",
    statement: "April 2026 statement",
    amount: "$56.78",
    due: "Due May 30",
    breakdownHeading: "Bill breakdown",
    items: [
      { label: "Canada-wide • 15 GB plan", amount: "$40.00" },
      { label: "Koodo Tab — device charge", amount: "$20.00" },
      { label: "Add-on — Intl text", amount: "$5.00" },
    ],
    credit: { label: "Account credit", amount: "–$10.00" },
    taxes: { label: "Taxes", amount: "$1.78" },
    totalLabel: "Total due",
    totalAmount: "$56.78",
    payingWith: "Paying with",
    card: "Visa •••• 4242",
    change: "Change",
    cta: "Review payment",
  },
  review: {
    title: "Review payment",
    amountLabel: "Payment amount",
    fullBalance: "Full balance",
    otherAmount: "Other amount",
    customLabel: "Amount to pay",
    upTo: "Up to",
    errorMin: "Enter an amount greater than $0.",
    errorMax: "Amount can't exceed your balance.",
    payVerb: "Pay",
    methodLabel: "Payment method",
    card: "Visa •••• 4242",
    change: "Change",
    autopayTitle: "Set up autopay",
    autopaySub: "Never miss a due date",
  },
  confirm: {
    title: "Payment confirmed",
    paidWord: "paid",
    confirmationLabel: "Confirmation #",
    confirmationNo: "8F3K-22A1",
    dateLabel: "Date",
    date: "May 25, 2026",
    methodLabel: "Method",
    card: "Visa •••• 4242",
    newBalanceLabel: "New balance",
    done: "Done",
    viewReceipt: "View receipt",
  },
};

const fr: KoodoStrings = {
  chrome: {
    back: "Retour",
    openPrototype: "Ouvrir le prototype interactif",
    restart: "Recommencer la démo",
  },
  home: {
    greeting: "Salut, Julien",
    planSubtitle: "Forfait pancanadien • 15 Go",
    notifications: "Notifications",
    usageTitle: "Utilisation du forfait",
    renews: "Renouv. 12 jours",
    dataValue: "8,8 Go",
    dataCaption: "restant sur 15",
    talk: { value: "Illimité", label: "Appels" },
    text: { value: "Illimité", label: "Textos" },
    balanceTitle: "Solde du compte",
    balanceAmount: "56,78 $",
    balanceDue: "Dû le 30 mai",
    payCta: "Payer 56,78 $",
    tabTitle: "Votre Tab",
    tabSub: "Solde restant de l'appareil",
    tabAmount: "240,00 $",
    tabOf: "de 360,00 $",
    nav: { home: "Accueil", usage: "Utilisation", bill: "Facture", shop: "Boutique", more: "Plus" },
  },
  bill: {
    title: "Facture",
    statement: "Relevé d'avril 2026",
    amount: "56,78 $",
    due: "Dû le 30 mai",
    breakdownHeading: "Détail de la facture",
    items: [
      { label: "Forfait pancanadien • 15 Go", amount: "40,00 $" },
      { label: "Tab Koodo — frais d'appareil", amount: "20,00 $" },
      { label: "Option — Textos internationaux", amount: "5,00 $" },
    ],
    credit: { label: "Crédit au compte", amount: "–10,00 $" },
    taxes: { label: "Taxes", amount: "1,78 $" },
    totalLabel: "Total dû",
    totalAmount: "56,78 $",
    payingWith: "Payer avec",
    card: "Visa •••• 4242",
    change: "Modifier",
    cta: "Vérifier le paiement",
  },
  review: {
    title: "Vérifier le paiement",
    amountLabel: "Montant du paiement",
    fullBalance: "Solde complet",
    otherAmount: "Autre montant",
    customLabel: "Montant à payer",
    upTo: "Jusqu'à",
    errorMin: "Saisir un montant supérieur à 0 $.",
    errorMax: "Le montant ne peut pas dépasser votre solde.",
    payVerb: "Payer",
    methodLabel: "Mode de paiement",
    card: "Visa •••• 4242",
    change: "Modifier",
    autopayTitle: "Activer le paiement auto",
    autopaySub: "Ne manquez jamais une échéance",
  },
  confirm: {
    title: "Paiement confirmé",
    paidWord: "payé",
    confirmationLabel: "N° de confirmation",
    confirmationNo: "8F3K-22A1",
    dateLabel: "Date",
    date: "25 mai 2026",
    methodLabel: "Mode",
    card: "Visa •••• 4242",
    newBalanceLabel: "Nouveau solde",
    done: "Terminé",
    viewReceipt: "Voir le reçu",
  },
};

const DICT: Record<Locale, KoodoStrings> = { en, fr };

export function koodoStrings(locale: Locale): KoodoStrings {
  return DICT[locale] ?? en;
}
