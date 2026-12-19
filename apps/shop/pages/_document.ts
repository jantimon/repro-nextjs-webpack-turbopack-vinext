import Document, { Head, Html, Main, NextScript } from "next/document";
import { createElement } from "react";

class CssFirstHead extends Head {
  getCssLinks(files: Parameters<Head["getCssLinks"]>[0]) {
    return [
      ...(super.getCssLinks(files) ?? []),
      // Inline script: Chrome waits for the CSS before fetching low-priority scripts.
      createElement("script", { key: "css-first", dangerouslySetInnerHTML: { __html: "0" } }),
    ];
  }
}

export default class CssFirstDocument extends Document {
  render() {
    return createElement(
      Html,
      null,
      createElement(CssFirstHead),
      createElement("body", null, createElement(Main), createElement(NextScript)),
    );
  }
}
