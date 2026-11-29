import { sourceLinks } from "@/content/sources";
import type { ToolPage } from "@/types/content";

const updatedAt = "2026-11-17";

export const toolPages: ToolPage[] = [
  {
    path: "/fiverr-fee-calculator",
    title: "Fiverr Fee & Seller Payout Calculator (20% Commission to PKR/USD)",
    description:
      "Estimate a Fiverr order in USD and PKR after the 20% platform commission and Payoneer or bank withdrawal fees. Add your own exchange rate for local take-home pay.",
    h1: "Fiverr Fee & Seller Payout Calculator (20% Fee to PKR & USD)",
    eyebrow: "20% platform assumption",
    directAnswer:
      "On a $100 Fiverr order this model deducts $20, then $1.60 at the 2% withdrawal assumption, and leaves $78.40. Fiverr's help center describes the 80% share. It does not describe the 2% withdrawal line. That line is ours. A local-currency rate is optional and is never filled in for you.",
    defaultPlatform: "fiverr",
    defaultTax: "filer",
    mode: "standard",
    updatedAt,
    sections: [
      {
        id: "hundred",
        heading: "How much is $100 on Fiverr after these deductions?",
        level: 2,
        blocks: [
          {
            type: "p",
            text: "A $100 Fiverr order at 20% and a 2% withdrawal assumption leaves $78.40 in the order currency. Type your own rate only if you want that net amount in another currency. The field is not filled with a country rate.",
          },
        ],
      },
      {
        id: "leave-out",
        heading: "What this Fiverr estimate leaves out",
        level: 2,
        blocks: [
          {
            type: "ul",
            items: [
              "The client service fee at checkout.",
              "Early Payout, unless you turn it on and type the percent Fiverr shows. It applies to the amount after the platform fee, not the full order.",
              "A Payoneer minimum fee, if your corridor has one.",
              "The margin inside Payoneer's exchange rate.",
              "Any tax already withheld by a bank.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can I estimate an Upwork order on this page?",
        answer:
          "No. This page is Fiverr only. Use the Upwork calculator for an Upwork order. It opens at 10% and does not include a Fiverr option.",
      },
    ],
    sources: [sourceLinks.fiverrEarnings, sourceLinks.fiverrHow, sourceLinks.payoneerPricing],
    related: [
      { href: "/upwork-fee-calculator", label: "Upwork calculator" },
      { href: "/wise-fee-calculator", label: "Wise Fee Calculator" },
      { href: "/guides/fiverr-fees", label: "Fiverr fees explained" },
      { href: "/guides/fiverr-earnings-calculation", label: "Step-by-step Fiverr math" },
      { href: "/guides/fiverr-withdrawal", label: "Withdrawals after the fee" },
    ],
  },
  {
    path: "/upwork-fee-calculator",
    title: "Upwork Fee & Freelancer Payout Calculator (0%–15% Fee to PKR/USD)",
    description:
      "Estimate an Upwork order in USD and PKR with a 0% to 15% service fee, Payoneer withdrawal percentage, or $0.99 Direct to Local Bank transfer.",
    h1: "Upwork Fee & Freelancer Payout Calculator (0%–15% Fee to PKR & USD)",
    eyebrow: "10% contract assumption",
    directAnswer:
      "Upwork charges a contract-specific freelancer service fee from 0% to 15%. This page opens at 10% so a $500 billing becomes $450 after the platform line, before the withdrawal assumption. If your offer shows another percentage, change it. Direct to Local Bank is $0.99 per withdrawal and replaces the percent withdrawal. It assumes this order is the whole withdrawal.",
    defaultPlatform: "upwork",
    defaultTax: "filer",
    mode: "standard",
    updatedAt,
    sections: [
      {
        id: "offer",
        heading: "Read the offer, then use the sketch",
        level: 2,
        blocks: [
          {
            type: "p",
            text: "A $100 Upwork order at 10% leaves $90 before withdrawal. At 5% it leaves $95. At 15% it leaves $85. A 2% withdrawal on $90 is $1.80, so the net is $88.20. The $0.99 local-bank fee replaces that percent and leaves $89.01. Use the fee on your offer.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Does Upwork charge 10% on every contract?",
        answer:
          "No. Upwork publishes a freelancer service fee from 0% to 15%, fixed on the contract. Ten percent is only the starting assumption on this page. Use the percentage on your offer.",
      },
    ],
    sources: [sourceLinks.upworkFee, sourceLinks.upworkPricing, sourceLinks.upworkBank],
    related: [
      { href: "/fiverr-fee-calculator", label: "Fiverr calculator" },
      { href: "/wise-fee-calculator", label: "Wise Fee Calculator" },
      { href: "/guides/upwork-fees", label: "How the Upwork fee is set" },
      { href: "/guides/upwork-withdrawal", label: "Withdrawal options and fees" },
      { href: "/guides/upwork-earnings-calculation", label: "Calculate an Upwork payment" },
    ],
  },
  {
    path: "/payoneer-fee-calculator",
    title: "Fiverr & Upwork Payoneer Withdrawal Fee Calculator (USD to PKR)",
    description:
      "Calculate your Payoneer withdrawal fee and USD to PKR exchange rate after Fiverr (20%) or Upwork (0%–15%) platform fees. Compare real take-home pay.",
    h1: "Fiverr & Upwork Payoneer Withdrawal Fee Calculator (USD to PKR)",
    eyebrow: "2% withdrawal assumption",
    directAnswer:
      "The 2% line is calculated on the balance after the platform fee. On $80 left from a Fiverr-style $100 order, it is $1.60. Payoneer's public range for bank withdrawals is about 1.2% to 4%, and your confirmation screen is the actual fee. Use this page to see the shape of a percentage withdrawal, then replace the rate with the one Payoneer quotes.",
    defaultPlatform: "fiverr",
    defaultTax: "filer",
    mode: "standard",
    updatedAt,
    sections: [
      {
        id: "where",
        heading: "Where the Payoneer line sits",
        level: 2,
        blocks: [
          {
            type: "p",
            text: "It never applies to the gross order or to the converted amount. A minimum fee, if your route has one, will not appear. An exchange-rate margin will not appear inside the 2% either. Compare this illustration with the quote in your account.",
          },
          {
            type: "example",
            title: "Withdrawal assumption after a $1,000 Fiverr-style order",
            orderAmountUsd: 1000,
            platform: "fiverr",
            taxStatus: "filer",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can this page log into Payoneer?",
        answer:
          "No. It never asks for Payoneer credentials. Type the order amount and the rate yourself.",
      },
    ],
    sources: [sourceLinks.payoneerPricing, sourceLinks.payoneerWithdraw],
    related: [
      { href: "/wise-fee-calculator", label: "Wise Fee Calculator" },
      { href: "/guides/payoneer-fees", label: "Payoneer's published range" },
      { href: "/guides/payoneer-withdrawal-charges", label: "Withdrawal checklist" },
    ],
  },
  {
    path: "/freelancer-income-calculator",
    title: "Monthly Freelancer Income & Take-Home Pay Calculator (PKR & USD)",
    description:
      "Project your monthly freelancer income and take-home pay in PKR and USD after Fiverr, Upwork, and Payoneer withdrawal fees across multiple orders.",
    h1: "Monthly Freelancer Income & Take-Home Pay Calculator (PKR & USD)",
    eyebrow: "One order, or a month of them",
    directAnswer:
      "Calculate one order, then multiply the estimated deposit by a whole number of similar orders. The monthly figure inherits every assumption: platform fee, 2% withdrawal, rate, and illustrative tax. It is not a salary. Orders in clearing, lost proposals, and business expenses are outside the multiplication.",
    defaultPlatform: "upwork",
    defaultTax: "filer",
    mode: "income",
    updatedAt,
    sections: [
      {
        id: "multiply",
        heading: "What the monthly field multiplies",
        level: 2,
        blocks: [
          {
            type: "p",
            text: "It multiplies the final converted amount, not the gross order amount. Ten orders are ten times the estimate, including ten platform fees and ten withdrawal assumptions. If your method uses a flat fee, this multiplication may overstate the payout cost. Use the assumptions only for planning.",
          },
          {
            type: "example",
            title: "The single order a monthly plan starts from",
            orderAmountUsd: 300,
            platform: "upwork",
            taxStatus: "filer",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can different orders be mixed?",
        answer:
          "Only if they share the amount, platform, and rate. For a real month of unlike orders, calculate them one by one and add the bank column in a sheet.",
      },
    ],
    sources: [sourceLinks.upworkFee, sourceLinks.fiverrEarnings],
    related: [
      { href: "/blog/freelancer-income-planning", label: "Plan a month with a cushion" },
      { href: "/blog/how-to-calculate-freelance-income", label: "Columns for a real month" },
      { href: "/fiverr-fee-calculator", label: "Fiverr calculator" },
      { href: "/wise-fee-calculator", label: "Wise Fee Calculator" },
    ],
  },
  {
    path: "/freelancer-tax-calculator",
    title: "Freelancer Tax Set-Aside & Net Payout Calculator",
    description:
      "Compare illustrative tax assumptions on converted freelance income. These percentages are not statutory rates or a tax assessment.",
    h1: "Freelancer tax estimate calculator",
    eyebrow: "Illustrative tax only",
    directAnswer:
      "The tax line applies an illustrative percentage after fees and currency conversion. The 1% and 2% options are examples only; they are not derived from the tax rules that apply to you. Review current official guidance or ask a qualified local adviser before treating any amount as payable.",
    defaultPlatform: "fiverr",
    defaultTax: "filer",
    mode: "standard",
    updatedAt,
    sections: [
      {
        id: "gap",
        heading: "What the gap between 1% and 2% means",
        level: 2,
        blocks: [
          {
            type: "p",
            text: "On the same converted amount, the 2% illustration is twice the 1% illustration. That is arithmetic only, not a statement about the tax treatment that applies to you. Actual rules and withholding can differ by jurisdiction.",
          },
          {
            type: "example",
            title: "1% tax illustration on a $100 Fiverr assumption",
            orderAmountUsd: 100,
            platform: "fiverr",
            taxStatus: "filer",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Will this tell me what tax I need to pay?",
        answer:
          "No. It will not calculate slabs, credits, or a special export regime. The disclaimer and the tax guide both say so, because a confident wrong percentage is more harmful than a clearly labeled illustration.",
      },
    ],
    sources: [],
    related: [
      { href: "/wise-fee-calculator", label: "Wise Fee Calculator" },
      { href: "/tax-guide/freelancer-tax", label: "Freelancer tax guide" },
      { href: "/tax-guide/tax-filing-status", label: "Tax filing status" },
      { href: "/tax-guide/it-export-tax", label: "IT export context" },
    ],
  },
];

export function getTool(path: string): ToolPage | undefined {
  return toolPages.find((page) => page.path === path);
}
