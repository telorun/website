import { DOCS } from "../site-pages.ts";

export const meta = () => [{ title: "Page not found | Telo" }, { name: "robots", content: "noindex" }];

export default function NotFound() {
  return (
    <section>
      <div className="wrap">
        <h1>There is no page at this address</h1>
        <p className="lede">
          <a href="/">Go to the front page</a> or <a href={DOCS}>read the documentation</a>.
        </p>
      </div>
    </section>
  );
}
