/** Dependency-free synthetic DOM unit checks for the inline route/filter code.
 * This is not a browser or rendering test. */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
for (const filename of fs.readdirSync(path.join(root, "templates"))) {
  const html = fs.readFileSync(path.join(root, "templates", filename), "utf8");
  const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const articleIDs = [...html.matchAll(/<article class="postfull" id="([^"]+)" data-article>/g)].map(x=>x[1]);
  const cardTags = [...html.matchAll(/<article class="postcard" data-card data-tag="([^"]+)">/g)].map(x=>x[1]);
  function el(init={}) {
    return {hidden:false,value:"",textContent:"",dataset:{},events:{},attrs:{},addEventListener(type,fn){this.events[type]=fn;},setAttribute(k,v){this.attrs[k]=v;},focus(){},scrollIntoView(){},...init};
  }
  const title=el({textContent:"Synthetic entry",focus(){}});
  const home=el({querySelector(){return title}});
  const archive=el({querySelector(){return title}});
  const articles=articleIDs.map(id=>el({id,querySelector(){return title}}));
  const cards=cardTags.map((tag,i)=>el({dataset:{tag}, textContent:"post "+i}));
  const buttons=["",...new Set(cardTags)].map(tag=>el({dataset:{tagFilter:tag}}));
  const search=el(),status=el(),empty=el(),clear=el(),posts=el();
  const map={"[data-home]":home,"#query":search,"#result-status":status,"#empty-state":empty,"#clear-search":clear,"#archive":archive,"#posts":posts};
  const sets={"[data-card]":cards,"[data-article]":articles,"[data-tag-filter]":buttons};
  const location={hash:""},ev={};
  const ctx={document:{title:"Demo",documentElement:{classList:{add(){}}},querySelector:s=>map[s],querySelectorAll:s=>sets[s]},location,window:{addEventListener:(type,fn)=>ev[type]=fn,scrollTo(){}}};
  vm.runInNewContext(code,ctx);
  assert.equal(cards.filter(x=>!x.hidden).length,3);
  assert.equal(articles.filter(x=>!x.hidden).length,0);
  search.value="zzzz";search.events.input();assert.equal(empty.hidden,false);assert.equal(cards.filter(x=>!x.hidden).length,0);
  clear.events.click();assert.equal(cards.filter(x=>!x.hidden).length,3);
  buttons[1].events.click();assert.equal(cards.filter(x=>!x.hidden).length,1);
  buttons[0].events.click();assert.equal(cards.filter(x=>!x.hidden).length,3);
  location.hash="#"+articleIDs[0];ev.hashchange();assert(home.hidden);assert.equal(articles[0].hidden,false);assert.equal(articles.filter(x=>!x.hidden).length,1);
  location.hash="#"+articleIDs[1];ev.hashchange();assert.equal(articles[0].hidden,true);assert.equal(articles[1].hidden,false);
  location.hash="#archive";ev.hashchange();assert.equal(home.hidden,false);assert.equal(articles.filter(x=>!x.hidden).length,0);
  location.hash="#home";ev.hashchange();assert.equal(cards.filter(x=>!x.hidden).length,3);
  console.log("PASS simulated route/filter: "+filename);
}
const gallery=fs.readFileSync(path.join(root,"index.html"),"utf8");
new vm.Script(gallery.match(/<script>([\s\S]*?)<\/script>/)[1]);
console.log("PASS gallery inline script syntax");
