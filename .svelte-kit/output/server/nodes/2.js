import * as server from '../entries/pages/_page.server.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/+page.server.js";
export const imports = ["_app/immutable/nodes/2.RuPGb5xn.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/BlCR15Mu.js","_app/immutable/chunks/B4fFy53G.js","_app/immutable/chunks/B5kH0G0P.js","_app/immutable/chunks/DckeXcAW.js","_app/immutable/chunks/BidIl7d-.js","_app/immutable/chunks/pr_Y6-5W.js","_app/immutable/chunks/BShunDFq.js","_app/immutable/chunks/C2KW-GG8.js","_app/immutable/chunks/DKWXgxRu.js","_app/immutable/chunks/CIHoya2c.js","_app/immutable/chunks/ByCpGLOE.js","_app/immutable/chunks/CY3H1XaN.js","_app/immutable/chunks/B7Wt8Q5D.js","_app/immutable/chunks/CksoBI8i.js","_app/immutable/chunks/Dp1pzeXC.js","_app/immutable/chunks/CuML7xoF.js","_app/immutable/chunks/C9q93MXQ.js","_app/immutable/chunks/DcG7jo1X.js","_app/immutable/chunks/D7f6aCn9.js"];
export const stylesheets = ["_app/immutable/assets/PopupModal.DNBk0uEp.css","_app/immutable/assets/Footer.Bv0KJ-vl.css","_app/immutable/assets/TapeTransition.BGjnBST5.css","_app/immutable/assets/StoriesCarousel.BcYShQxx.css","_app/immutable/assets/Demands.6XLwx9r4.css","_app/immutable/assets/RotatingPhrase.BFcmeE76.css","_app/immutable/assets/2.CR1lWmMc.css"];
export const fonts = [];
