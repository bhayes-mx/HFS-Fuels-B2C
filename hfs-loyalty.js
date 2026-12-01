(function(){
const PAGES=['loyalty','sign-up-access','current-offers'];
const D={
'loyalty':{k:'Loyalty Program',h:'Loyalty Program overview',p:'The front door to the Sinclair loyalty app. Sells the program in one scroll and sends drivers to download.',s:[
{w:2,ic:'campaign',t:'Program hero',d:'Program name and logo, a one-line value proposition, and the primary “Get the app” call to action. Hero image or app screen.',n:['Program name & logo','Value proposition','Hero art']},
{w:1,ic:'qr_code_2',t:'App download',d:'App Store and Google Play badges plus a QR code for desktop visitors. Mirrors the Download the Apps page.',n:['Store listings','Launch date']},
{w:3,ic:'format_list_numbered',t:'How it works',d:'Three or four plain steps from download to first reward, e.g. download, join, earn at the pump and in store, redeem.',n:['Earn rules','Redemption method']},
{w:2,ic:'workspace_premium',t:'Member benefits',d:'Headline benefits of membership: fuel discounts, in-store savings, birthday or welcome rewards. If the program has tiers, a short tier ladder lives here.',n:['Benefit list','Tier structure (if any)']},
{w:1,ic:'handshake',t:'Partner brands',d:'Logos of third-party partners whose offers or points connect to the program, with a line on what each partner adds.',n:['Partner agreements','Logo approvals']},
{w:2,ic:'local_offer',t:'Featured deals preview',d:'Three or four current member deals pulled from Rewards & Deals, linking through to the full list.',n:['Deal feed or CMS source']},
{w:1,ic:'link',t:'Works with DINOPAY & Mobile Advantage',d:'How the loyalty app relates to existing Sinclair apps: whether accounts link, savings stack, or one replaces the other.',n:['Integration decision']},
{w:3,ic:'quiz',t:'FAQ & terms',d:'Top questions about joining, earning, expiration and privacy, plus links to full program terms and the privacy policy.',n:['Program terms','Legal review']}]},
'sign-up-access':{k:'Loyalty Program',h:'Sign-Up & Access',p:'Everything a driver needs to join, sign in and manage their membership. Most actions happen in the app; this page explains and points there.',s:[
{w:2,ic:'install_mobile',t:'Get the app',d:'Store badges, QR code and supported devices / OS versions. The only way to join if the program is app-only.',n:['Store listings','Device requirements']},
{w:1,ic:'verified_user',t:'Eligibility',d:'Who can join: age minimum, U.S. residency, participating states or stations, and any exclusions (e.g. fleet accounts).',n:['Eligibility rules','Participating locations']},
{w:3,ic:'how_to_reg',t:'Joining step by step',d:'Numbered walkthrough of account creation with app screenshots: create account, verify phone or email, add payment (if required), opt in to offers.',n:['Final app flow','Screenshots']},
{w:1,ic:'sync_alt',t:'Link existing accounts',d:'How to connect an existing DINOPAY or Mobile Advantage account, and what carries over (history, saved payment, balances).',n:['Integration decision']},
{w:1,ic:'credit_card',t:'Physical card or phone number',d:'Alternate ways to identify at the pump or register for members without a phone in hand, if supported.',n:['In-store ID method']},
{w:1,ic:'login',t:'Sign in & account help',d:'Sign-in link (if a web account exists), forgot password, update profile, and how to delete an account.',n:['Web login decision','Account deletion process']},
{w:2,ic:'shield_lock',t:'Privacy & communications',d:'What data the program collects, how it is shared with partners, and how to manage email, SMS and push preferences.',n:['Privacy policy','Partner data terms']},
{w:1,ic:'support_agent',t:'Support',d:'Troubleshooting for common sign-up problems and a route to Customer Service.',n:['Support channel & hours']}]},
'current-offers':{k:'Loyalty Program',h:'Rewards & Deals',p:'Shows what members earn and what they can get right now. Should stay current, ideally fed from the same source as the app.',s:[
{w:3,ic:'stars',t:'Live member deals',d:'Filterable grid of current offers (fuel, in-store, partner) with value, expiration and “Open in app” action. Empty state for when no deals are running.',n:['Deal feed / CMS','Offer imagery']},
{w:1,ic:'add_circle',t:'How you earn',d:'Earn rates: points or cents off per gallon, in-store purchases, bonus categories, and any caps.',n:['Earn rules']},
{w:1,ic:'redeem',t:'How you redeem',d:'Where and how rewards are used: at the pump, inside the store, or with partners, plus minimums and expiration.',n:['Redemption rules']},
{w:1,ic:'leaderboard',t:'Tiers & status',d:'Tier names, thresholds and the extra perks at each level. Remove if the program is flat.',n:['Tier structure (if any)']},
{w:2,ic:'storefront',t:'Partner offers',d:'Third-party deals from integrated partners, grouped by partner, with how to activate each (link account, show code, auto-applied).',n:['Partner agreements','Activation method']},
{w:1,ic:'event',t:'Limited-time bonuses',d:'Seasonal or event-based point multipliers and promotions; can cross-link Active Promotions.',n:['Promo calendar']},
{w:3,ic:'gavel',t:'Offer fine print',d:'Standard terms for deals: participating locations, stacking with DINOPAY or Mobile Advantage, limits per visit and expiration policy.',n:['Legal review']}]}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function render(id,o){const d=D[id];const tabs=[['loyalty','Overview'],['sign-up-access','Sign-Up & Access'],['current-offers','Rewards & Deals']];
return `<div class="wrap loy">${o.crumbs}<div class="loy-head"><span class="kicker">${esc(d.k)}</span><h1>${esc(d.h)}</h1><p>${esc(d.p)}</p></div>
<nav class="loy-tabs" aria-label="Loyalty Program pages">${tabs.map(([t,l])=>`<a href="${o.href(t)}"${t===id?' aria-current="page"':''}>${l}</a>`).join('')}</nav>
<div class="loy-grid">${d.s.map(s=>`<section class="loy-box w${s.w}"><div class="loy-bh"><span class="ms">${s.ic}</span><h2>${esc(s.t)}</h2></div><p>${esc(s.d)}</p><div class="loy-need"><span class="loy-nl">Needed</span>${s.n.map(x=>`<span class="loy-chip">${esc(x)}</span>`).join('')}</div></section>`).join('')}</div></div>`}
window.HFSLoy={has:id=>PAGES.includes(id),render};
})();
