"""Run after every change, before pushing: checks the recipes and stamps a new release in sw.js."""
import hashlib, pathlib, re, subprocess
root = pathlib.Path(__file__).resolve().parent.parent
check = r'''
const fs=require("fs"),src=fs.readFileSync("recipes.js","utf8")+fs.readFileSync("library.js","utf8")+fs.readFileSync("app.js","utf8").match(/const CATS[\s\S]*?const AISLES.*\n/)[0];
const {LIB,INGREDIENTS:I,RECIPES:R,CATS,CUISINES,MAINS,AISLES}=new Function(src+";return{LIB:LIBRARY,INGREDIENTS,RECIPES,CATS,CUISINES,MAINS,AISLES}")();
const bad=[],U=["g","ml","tsp","tbsp","cup","pc","can","clove","slice","handful","mug","sprig"],V=["splash","pinch","few"],two=(x,w)=>{if(!Array.isArray(x)||x.length!==2||!x.every(s=>typeof s==="string"&&s))bad.push(w+": needs English and Dutch")};
const seen={};for(const a in LIB)if(!AISLES[a])bad.push(a+": unknown aisle in library");for(const k in I){for(const n of [I[k].n[0]]){const x=n.split("|")[0].toLowerCase();if(seen[x])bad.push("same item twice: "+x);seen[x]=1}two(I[k].n,k);if(!AISLES[I[k].a])bad.push(k+": unknown aisle");if(I[k].by&&!I[k].cup)bad.push(k+": by without cup")}
const ids=new Set();for(const r of R){if(ids.has(r.id))bad.push(r.id+": used twice");ids.add(r.id);two(r.name,r.id);two(r.src,r.id+" src");if(!CATS[r.cat]||!CUISINES[r.cuisine]||!MAINS[r.main])bad.push(r.id+": unknown category, cuisine or main");if(!(r.serves>0&&r.act>0))bad.push(r.id+": serves or act missing");r.steps.forEach((s,n)=>{two(s.slice(0,2),r.id+" step "+(n+1));if(s[2]&&!(s[2].min>0))bad.push(r.id+": bad timer")});if(!fs.existsSync("art/"+(r.art||r.cat)+".webp"))bad.push(r.id+": no drawing");if(r.kitchen)two(r.kitchen,r.id);for(const x of r.ing){if(x.g){two(x.g,r.id);continue}if(!I[x.i])bad.push(r.id+": unknown ingredient "+x.i);if(x.x)two(x.x,r.id+" "+x.i);if(x.u&&!U.includes(x.u)&&!V.includes(x.u))bad.push(r.id+": unknown unit "+x.u);if(U.includes(x.u)&&x.q==null)bad.push(r.id+": "+x.i+" has no amount")}}
if(bad.length){console.error(bad.join("\n"));process.exit(1)}console.log(R.length+" recipes, "+Object.keys(I).length+" grocery items OK");
'''
subprocess.run(["node", "-e", check], cwd=root, check=True)
sw = (root / "sw.js").read_text()
art = ", ".join(f'"art/{f.name}"' for f in sorted((root / "art").glob("*.webp")))
sw = re.sub(r"const ART = \[.*?\];", lambda m: f"const ART = [{art}];", sw)
files = [f if f != "./" else "index.html" for f in re.findall(r'"([^"]+)"', re.search(r"FILES = \[(.*?)\]", sw).group(1))] + [f"art/{f.name}" for f in sorted((root / "art").glob("*.webp"))]
h = hashlib.sha256(re.sub(r'RELEASE = "[^"]*"', "", sw).encode())
for f in files: h.update((root / f).read_bytes())
(root / "sw.js").write_text(re.sub(r'RELEASE = "[^"]*"', f'RELEASE = "{h.hexdigest()[:10]}"', sw))
print("release", h.hexdigest()[:10])
