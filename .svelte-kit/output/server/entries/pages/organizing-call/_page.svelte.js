import { $ as attr, a2 as escape_html, a0 as stringify } from "../../../chunks/index.js";
import { b as base } from "../../../chunks/server.js";
import "@sveltejs/kit/internal/server";
import { M as Meta, F as Footer } from "../../../chunks/Footer.js";
import { E as EmbeddedForm } from "../../../chunks/EmbeddedForm.js";
const call = {
  dateLabel: "Wednesday, December 9",
  shortDate: "Dec 9",
  time: "5pm PT / 8pm ET"
};
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const title = `Organizing call, ${call.shortDate} on Zoom: Let's Put Prime Members' Power to Work | Prime Members for a Cleaner Amazon`;
    const description = `An organizing call for Amazon customers this holiday season. ${call.dateLabel}${`, ${call.time}`}, on Zoom.`;
    Meta($$renderer2, {
      title,
      description,
      canonical: "https://primemembers.earth/organizing-call/",
      noindex: false
    });
    $$renderer2.push(`<!----> <section class="signup svelte-i5vhiy"><div class="signup-background svelte-i5vhiy" aria-hidden="true"><img${attr("src", `${stringify(base)}/hero-bg.webp`)} alt="" class="svelte-i5vhiy"/></div> <div class="layout svelte-i5vhiy"><header class="intro svelte-i5vhiy"><p class="eyebrow svelte-i5vhiy">Online organizing call</p> <h1 class="svelte-i5vhiy">Prime Members Helped Build Amazon. Let's Put That Power to Work.</h1> <p class="subtitle svelte-i5vhiy">An organizing call for Amazon customers this holiday season</p> <p class="when svelte-i5vhiy"><span class="when-date svelte-i5vhiy">${escape_html(call.dateLabel)}</span> <span class="when-time svelte-i5vhiy">${escape_html(call.time)}${escape_html(" · ")}on Zoom</span></p></header> <aside class="form-column svelte-i5vhiy" id="register"><div class="form-card svelte-i5vhiy"><h2 class="svelte-i5vhiy">Save your spot</h2> `);
    EmbeddedForm($$renderer2, {
      src: "https://act.stand.earth/page/104780/petition/1",
      title: "Sign up for the organizing call"
    });
    $$renderer2.push(`<!----> <p class="form-note svelte-i5vhiy">Can't make it live? Sign up and we'll send you the recording.</p></div></aside> <div class="story svelte-i5vhiy"><section class="block svelte-i5vhiy"><h2 class="svelte-i5vhiy">Why join</h2> <p class="svelte-i5vhiy">Many of us who rely on Amazon have mixed feelings about the cost of its convenience. Most of Amazon's delivery vans still run on fossil fuels that pollute our air, even when electric vans are within reach. Workers who pack and deliver our orders have protested unsafe conditions. Amazon's AI data centers are powered with fossil fuels. Last year, Amazon's reliance on fossil fuel increased its climate pollution 16%.</p> <p class="svelte-i5vhiy">Amazon has the resources to choose better options. What will move it is us, its customers. When we organize and speak up together, we put at risk what Amazon protects most: our loyalty.</p> <p class="svelte-i5vhiy">The holiday shopping season is Amazon's busiest time of year, when our voices matter most.</p></section> <section class="block svelte-i5vhiy"><h2 class="svelte-i5vhiy">What we'll do together</h2> <ol class="agenda svelte-i5vhiy"><li><h3 class="svelte-i5vhiy"><span class="agenda-number svelte-i5vhiy">1</span>Hear from fellow members</h3> <p class="svelte-i5vhiy">Members will share why they got involved and what happened when they raised their concerns with Amazon.</p></li> <li><h3 class="svelte-i5vhiy"><span class="agenda-number svelte-i5vhiy">2</span>Take on Amazon's data centers</h3> <p class="svelte-i5vhiy">Amazon is choosing to power its AI data centers with <a${attr("href", `${stringify(base)}/texas-gas-plant/`)} class="svelte-i5vhiy">fossil fuels</a>. We'll talk about what's at stake and how customers can push for clean energy.</p></li> <li><h3 class="svelte-i5vhiy"><span class="agenda-number svelte-i5vhiy">3</span>Introduce the Delivery Diary</h3> <p class="svelte-i5vhiy">We'll introduce a new tool that Amazon shoppers can use to build a data-driven case against Amazon: the <a${attr("href", `${stringify(base)}/diary/`)} class="svelte-i5vhiy">Delivery Diary</a>.</p></li> <li><h3 class="svelte-i5vhiy"><span class="agenda-number svelte-i5vhiy">4</span>Plan what comes next</h3> <p class="svelte-i5vhiy">We'll share the ways you can step up this holiday season and beyond.</p></li></ol></section> <section class="block svelte-i5vhiy"><h2 class="svelte-i5vhiy">Who should come</h2> <p class="svelte-i5vhiy">Any Amazon customer, whether you're brand new or have been with us from the start. No experience needed.</p> <p class="svelte-i5vhiy">If you can, have a recent Amazon delivery in mind. We'll log it together.</p> <p class="hosts svelte-i5vhiy">Hosted by Prime members across the US and Canada.</p> <a class="btn btn-cta jump-to-form svelte-i5vhiy" href="#register">Save my spot</a></section></div></div></section> `);
    Footer($$renderer2);
    $$renderer2.push(`<!---->`);
  });
}
export {
  _page as default
};
