import * as universal from '../entries/pages/_layout.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.js";
export const imports = ["_app/immutable/nodes/0.oj21GVZ8.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/BlCR15Mu.js","_app/immutable/chunks/BidIl7d-.js","_app/immutable/chunks/pr_Y6-5W.js","_app/immutable/chunks/BShunDFq.js","_app/immutable/chunks/DckeXcAW.js","_app/immutable/chunks/C2KW-GG8.js","_app/immutable/chunks/B4fFy53G.js"];
export const stylesheets = ["_app/immutable/assets/PopupModal.DNBk0uEp.css","_app/immutable/assets/0.CjDmNM7I.css"];
export const fonts = [];
