import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { App } from "../app/app";
import { i18n } from "../i18n";
import { Brand, withBrand } from "./brand";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it("draws the mark with the name hidden inside it", () => {
	const { container } = render(<p>{withBrand("With ClassKit you get a site")}</p>);
	const paragraph = container.querySelector("p")!;
	expect(paragraph.textContent).toBe("With ClassKit you get a site");
	expect(paragraph.querySelectorAll(".brand")).toHaveLength(1);
	expect(paragraph.querySelector(".brand .sr")?.textContent).toBe("ClassKit");
	expect([...paragraph.querySelectorAll(".brand > i")].every(part => part.getAttribute("aria-hidden") === "true")).toBe(true);
});

it("replaces every name in a string and leaves other text alone", () => {
	const { container } = render(<p>{withBrand("ClassKit and ClassKit")}</p>);
	expect(container.querySelectorAll(".brand")).toHaveLength(2);
	expect(withBrand("No name here")).toBe("No name here");
});

it("renders the hero size without the punch when still", () => {
	const { container } = render(<Brand hero still />);
	const mark = container.querySelector(".brand")!;
	expect(mark.classList.contains("brand-hero")).toBe(true);
	expect(mark.hasAttribute("data-still")).toBe(true);
});

it.each(["he", "en"])("shows no bare ClassKit text outside the mark on any page in %s", async language => {
	vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
	await i18n.changeLanguage(language);
	for (const hash of ["#/", "#/packages", "#/about", "#/book/system", "#/demo"]) {
		window.history.replaceState(null, "", hash);
		await act(async () => { render(<App />); });
		const bare: string[] = [];
		const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
		for (let node = walker.nextNode(); node; node = walker.nextNode()) {
			if (node.textContent?.includes("ClassKit") && !(node.parentElement?.closest(".brand .sr"))) bare.push(node.textContent);
		}
		expect(bare, hash).toEqual([]);
		expect(screen.getAllByRole("main").length).toBeGreaterThan(0);
		cleanup();
	}
});
