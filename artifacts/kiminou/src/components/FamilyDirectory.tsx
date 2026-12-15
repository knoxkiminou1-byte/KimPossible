import { useState } from "react";

export const FAMILY_PEOPLE = [
  {name:"Rev. Elisha Bonaparte McNair",branch:"McNair",relation:"Great-grandfather",note:"Military chaplain in postwar Germany; named in Martha Stark's 1949 account.",source:"Remapping Black Germany; family interview"},
  {name:"Sarah Lee Williams McNair",branch:"McNair",relation:"Great-grandmother",note:"Teacher; mother of Faye.",source:"2023 Dancers’ Group family interview"},
  {name:"Dr. Faye McNair-Knox",branch:"McNair",relation:"Maternal grandmother",note:"Scholar and former executive director of One East Palo Alto.",source:"Published memorial"},
  {name:"Ronald Knox",branch:"Knox",relation:"Maternal grandfather",note:"Father of RaShida Knox.",source:"Family-confirmed relationship"},
  {name:"RaShida Knox",branch:"Knox",relation:"Mother",note:"Contributor to longitudinal East Palo Alto language research; subject of An Ode to Rashida.",source:"Girlz II Women (2013); family-confirmed relationship"},
  {name:"Estella Mavis Knox",branch:"Knox",relation:"Grandfather's sister",note:"Sister of Ronald Knox.",source:"Published obituary"},
  ...["Joseph DeWitt McNair","Teirrah McNair","CorAnn Withers","Joyce Kolheim McNair"].map(name=>({name,branch:"McNair",relation:"Grandmother's sibling",note:"Named among Faye's siblings.",source:"Published memorial"})),
  {name:"Halili Knox",branch:"Connected",relation:"Aunt",note:"Performer and broadcaster.",source:"Published memorial and professional biography"},
  {name:"Muisi-Kongo Malonga",branch:"Connected",relation:"Aunt",note:"Dance artist; daughter of Faye and Malonga Casquelourd.",source:"2023 Dancers’ Group family interview"},
  {name:"Matsoua Malonga",branch:"Connected",relation:"Grandson of Faye",note:"Named among Faye's grandsons.",source:"Published memorial"},
  {name:"Kiminou Knox",branch:"Knox",relation:"Next generation",note:"Son of RaShida Knox; author and poet.",source:"Family-confirmed relationship"}
];
const publicSources = [
 {title:"Dr. Faye McNair-Knox — organizational memorial",publisher:"One East Palo Alto",url:"https://www.1epa.org/home/one-east-palo-alto-pays-homage-to-our-fearless-leader-dr-faye-mcnair-knox",detail:"Organizational history, public service, family memorial."},
 {title:"Warren Award: Dr. Faye McNair Knox",publisher:"County of San Mateo",url:"https://www.smcgov.org/district-4/news/warren-award-dr-faye-mcnair-knox",detail:"Public recognition of community leadership."},
 {title:"Dr. Faye McNair Knox",publisher:"East Palo Alto Today",url:"https://www.epatoday.org/post/dr-faye-mcnair-knox",detail:"Published memorial and family history."},
 {title:"Estella Mavis Knox — obituary",publisher:"East Bay Times / Legacy",url:"https://www.legacy.com/us/obituaries/eastbaytimes/name/estella-knox-obituary?id=16678687",detail:"Published Knox family record."},
 {title:"Keepers of Home: Muisi-kongo & Kiazi Malonga",publisher:"Dancers’ Group · 2023",url:"https://dancersgroup.org/2023/04/keepers-of-home-muisi-kongo-kiazi-malonga/",detail:"Oral history and family photographs."},
 {title:"Fua Dia Congo",publisher:"Malonga Arts Collective",url:"https://malongaartscollective.org/fua-dia-congo-about/",detail:"Institutional history of the dance company."},
 {title:"Muisi-kongo Malonga",publisher:"Alliance for California Traditional Arts",url:"https://actaonline.org/profile/muisi-kongo-malonga/",detail:"Artist profile and cultural lineage."},
 {title:"Remapping Black Germany",publisher:"Project MUSE / University of Massachusetts Press",url:"https://muse.jhu.edu/book/56819",detail:"Scholarly collection containing Martha Stark’s 1949 account."}
];
export default function FamilyDirectory(){
  const [query,setQuery]=useState(()=>new URLSearchParams(window.location.search).get("relative")??"");
  const [branch,setBranch]=useState("All");
  const results=FAMILY_PEOPLE.filter(p=>(branch==="All"||p.branch===branch)&&[p.name,p.relation,p.note].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <section id="family-directory" className="mt-14 scroll-mt-28" aria-labelledby="family-directory-heading">
    <h3 id="family-directory-heading" className="font-serif text-3xl text-white mb-4">Family directory</h3>
    <p className="text-sm text-white/70 mb-6">Select a person to read a short record and its evidence trail. This is a selected maternal archive.</p>
    <div className="grid gap-4 sm:grid-cols-2 mb-6">
      <label className="text-sm text-white/80">Search relatives<input type="search" value={query} onChange={e=>setQuery(e.target.value)} className="mt-2 block w-full border border-white/25 bg-black p-3" /></label>
      <label className="text-sm text-white/80">Branch<select value={branch} onChange={e=>setBranch(e.target.value)} className="mt-2 block w-full border border-white/25 bg-black p-3">{["All","McNair","Knox","Connected"].map(b=><option key={b}>{b}</option>)}</select></label>
    </div>
    <p aria-live="polite" className="text-sm text-white/65 mb-4">{results.length} family records</p>
    <div className="grid gap-3 sm:grid-cols-2">{results.map(p=><details key={p.name} className="border border-white/15 p-4"><summary className="cursor-pointer text-amber-100 font-serif text-lg">{p.name}<span className="block text-xs text-white/65 font-sans mt-1">{p.relation}</span></summary><p className="text-sm text-white/75 mt-4">{p.note}</p><p className="text-xs text-white/60 mt-3">Evidence: {p.source}</p></details>)}</div>
    {!results.length && <p className="text-white/75">No matching relatives. <button onClick={()=>{setQuery("");setBranch("All")}} className="text-amber-200 underline">Reset search</button></p>}
    <section className="mt-14 border-t border-white/15 pt-8" aria-labelledby="family-sources"><h3 id="family-sources" className="font-serif text-2xl text-white mb-3">Historical records &amp; photographs</h3><p className="text-sm text-white/70 mb-5">Open the original sources for published memorials, historical material and family photographs. Linked documents remain with their respective publishers; private family records are not reproduced here.</p><div className="grid gap-3 sm:grid-cols-2">{publicSources.map(s=><article key={s.url} className="border border-white/15 p-4"><p className="text-xs text-amber-300">{s.publisher}</p><a href={s.url} target="_blank" rel="noopener noreferrer" className="block font-serif text-lg mt-2 text-white underline underline-offset-4">{s.title}</a><p className="text-sm text-white/70 mt-2">{s.detail}</p></article>)}</div></section>
  </section>;
}
