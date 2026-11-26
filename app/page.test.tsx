import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("affiche le titre, le texte d'introduction et les liens d'action", () => {
    const markup = renderToStaticMarkup(<Home />);

    expect(markup).toContain("Votre prochaine idée commence ici.");
    expect(markup).toContain("Une page simple, moderne et responsive");
    expect(markup).toContain('id="decouvrir"');
    expect(markup.match(/href="#decouvrir"/g)).toHaveLength(2);
  });
});
