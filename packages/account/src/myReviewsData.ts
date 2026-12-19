import type { ComponentProps } from "react";
import type { QuestionItem, ReviewCard } from "@example/reviews";

type Review = ComponentProps<typeof ReviewCard>["review"];
type Question = ComponentProps<typeof QuestionItem>["question"];

export type ReviewState = "published" | "inReview" | "declined";

export type MyReview = { productSlug: string; state: ReviewState; review: Review };

export type ProductToReview = { productSlug: string; color: string; deliveredOn: string };

export type MyQuestion = { productSlug: string; question: Question };

export const pointsPerReview = 50;

export const myReviews: MyReview[] = [
  {
    productSlug: "sorrel-peak-trail-28",
    state: "published",
    review: {
      id: "my-r1",
      category: "backpacks",
      rating: 5,
      title: "My everyday pack, also on the bike",
      text: "Fits a laptop sleeve, lunch and a rain jacket. The hip belt pockets hold a phone without it bouncing.",
      author: "Anna B.",
      date: "2026-10-11",
      verified: true,
      helpful: 14,
      photos: 2,
      recommends: true,
    },
  },
  {
    productSlug: "brackfell-storm-shell-jacket",
    state: "published",
    review: {
      id: "my-r2",
      category: "clothing",
      rating: 4,
      title: "Dry after a full day of rain",
      text: "Kept me dry on a wet day in the Black Forest. The hood could be a bit bigger over a helmet.",
      author: "Anna B.",
      date: "2026-09-02",
      verified: true,
      helpful: 6,
      photos: 0,
      recommends: true,
    },
  },
  {
    productSlug: "brackfell-pocket-stove",
    state: "inReview",
    review: {
      id: "my-r3",
      category: "cooking",
      rating: 4,
      title: "Boils fast, a little loud",
      text: "Half a litre in under three minutes at 1,800 m. The piezo started every time.",
      author: "Anna B.",
      date: "2026-12-14",
      verified: true,
      helpful: 0,
      photos: 1,
      recommends: true,
    },
  },
];

export const productsToReview: ProductToReview[] = [
  { productSlug: "ollvan-dash-trail-runner", color: "Lime", deliveredOn: "2026-11-30" },
  { productSlug: "hollin-camp-mug", color: "Ember", deliveredOn: "2026-11-30" },
  { productSlug: "sorrel-peak-vertex-harness", color: "Teal", deliveredOn: "2026-10-22" },
];

export const myQuestions: MyQuestion[] = [
  {
    productSlug: "tarnwick-alpine-minus-10-bag",
    question: {
      id: "my-q1",
      category: "sleeping",
      text: "Is the bag warm enough for a winter night in a hut without heating?",
      author: "Anna B.",
      date: "2026-11-21",
      answers: [
        {
          author: "Cairnline workshop",
          text: "Yes, down to about −10 °C. In an unheated hut you will be comfortable with a base layer.",
          staff: true,
        },
      ],
    },
  },
  {
    productSlug: "sorrel-peak-dynamic-rope-60",
    question: {
      id: "my-q2",
      category: "climbing",
      text: "Does the rope have a middle mark?",
      author: "Anna B.",
      date: "2026-12-09",
      answers: [],
    },
  },
];
