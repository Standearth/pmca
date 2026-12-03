import { a8 as head, $ as attr, a0 as stringify } from "../../../chunks/index.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const zoomUrl = "https://stand-earth.zoom.us/j/82362500948?pwd=zcZ84HIMUvuHLPPbfx17ABbl81wZ26.1&jst=2";
    head($$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Joining the organizing call…</title>`);
      });
      $$renderer3.push(`<meta name="robots" content="noindex"/> <meta http-equiv="refresh"${attr("content", `0; url=${stringify(zoomUrl)}`)}/>`);
    });
    $$renderer2.push(`<section class="redirect svelte-41n3yk"><p>Taking you to the Zoom call… <a${attr("href", zoomUrl)} class="svelte-41n3yk">Click here if nothing happens.</a></p></section>`);
  });
}
export {
  _page as default
};
