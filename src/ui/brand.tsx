import { Fragment, type ReactNode } from "react";
import "./brand.css";

const name = "ClassKit";

/** The ClassKit mark. In text it is set to the text's cap height; `hero` is the headline size, and `still` skips the punch. */
export function Brand({ hero, still }: { hero?: boolean; still?: boolean }) {
	return <span className={hero ? "brand brand-hero" : "brand"} data-still={still || undefined}>
		<i className="ink" aria-hidden="true" /><i className="dot" aria-hidden="true" /><span className="sr">{name}</span>
	</span>;
}

/** Copy text with each "ClassKit" drawn as the mark. Text without the name comes back as it is. */
export function withBrand(text: string): ReactNode {
	const parts = text.split(name);
	if (parts.length === 1) return text;
	return parts.map((part, index) => <Fragment key={index}>{index > 0 && <Brand />}{part}</Fragment>);
}
