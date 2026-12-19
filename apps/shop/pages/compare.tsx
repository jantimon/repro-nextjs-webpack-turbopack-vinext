import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import {
  CompareCategoryNote,
  CompareEmpty,
  CompareHeader,
  CompareSuggestions,
  CompareTable,
} from "@example/campaigns";
import { getProduct, type Product } from "@example/data";
import { removeCompared, replaceCompared, useComparedSlugs } from "@example/product";
import { FeedbackPrompt, HelpTeaser, PageHeading, PriceMatchNote } from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Compare products" }];

export default function ComparePage() {
  const router = useRouter();
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const compared = useComparedSlugs()
    .map((slug) => getProduct(slug))
    .filter((product): product is Product => product !== undefined);

  useEffect(() => {
    if (typeof router.query.products === "string") {
      replaceCompared(router.query.products.split(","));
      void router.replace("/compare", undefined, { shallow: true });
    }
  }, [router]);

  return (
    <>
      <PageHeading title="Compare products" breadcrumbs={breadcrumbs} />
      <CompareHeader
        productSlugs={compared.map((product) => product.slug)}
        onlyDifferences={onlyDifferences}
        onOnlyDifferencesChange={setOnlyDifferences}
      />
      <CompareCategoryNote products={compared} />
      {compared.length === 0 ? (
        <CompareEmpty />
      ) : (
        <CompareTable
          products={compared}
          onlyDifferences={onlyDifferences}
          onRemove={removeCompared}
        />
      )}
      <CompareSuggestions products={compared} />
      <HelpTeaser topic="shopping" />
      <FeedbackPrompt pageName="compare" />
      <PriceMatchNote />
    </>
  );
}
