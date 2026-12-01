import type { Matcher, MatcherOptions } from "@testing-library/react";

/** A getByText matcher for copy that holds the ClassKit mark: it compares the element's full text content, and only the innermost element that has it. */
export function fullText(expected: Matcher) {
	const same = (text: string | null) => typeof expected === "string" ? text === expected : expected instanceof RegExp ? expected.test(text ?? "") : false;
	return (_content: string, element: Element | null) => Boolean(element && same(element.textContent) && !Array.from(element.children).some(child => same(child.textContent)));
}

/** The same queries, with getByText matching by full text content so the mark inside a line does not split it. */
export function byFullText<Queries extends { getByText: (text: Matcher, options?: MatcherOptions) => HTMLElement }>(queries: Queries): Queries {
	return { ...queries, getByText: (text: Matcher, options?: MatcherOptions) => queries.getByText(fullText(text), options) };
}
