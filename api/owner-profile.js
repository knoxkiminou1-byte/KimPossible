const { timingSafeEqual,createHash }=require("node:crypto");
const { z }=require("zod");
const repository="knoxkiminou1-byte/KimPossible";
const path="artifacts/kiminou/src/content/author-profile.json";
const endpoint="https://api.github.com/repos/"+repository+"/contents/"+path;
const text=z.string().trim().min(1).max(5000);
const publicUrl=z.string().url().refine(s=>s.startsWith("https://"),"HTTPS required");
const record=z.object({venue:text,publisher:text.optional(),title:text,type:text,date:z.string().regex(/^\d{4}(?:-\d{2}-\d{2})?$/),url:publicUrl.optional()});
const acceptance=z.object({venue:text,acceptedOn:text,titles:z.array(text).min(1).max(30)});
const athletics=z.object({height:z.string().min(1).max(20),weightLbs:z.number().int().min(50).max(700),position:z.string().min(1).max(100),highSchool:text,graduationYear:z.number().int().min(1900).max(2100),weightSource:text});
const allowed=z.object({shortBio:text,searchDescription:z.string().trim().min(1).max(320),athletics,publications:z.array(record).max(500),recentAcceptances:z.array(acceptance).max(200)});
const requestSchema=z.object({sha:z.string().regex(/^[a-f0-9]{40}$/),profile:allowed});
const digest=s=>createHash("sha256").update(s).digest();
function authenticated(req){const key=process.env.OWNER_PORTAL_SECRET;if(!key||key.length<32)return false;const header=req.headers.authorization||"";return typeof header==="string"&&header.startsWith("Bearer ")&&timingSafeEqual(digest(header.slice(7)),digest(key));}
async function github(method,body){const res=await fetch(endpoint+(method==="GET"?"?ref=main":""),{method,headers:{Authorization:"Bearer "+process.env.OWNER_GITHUB_TOKEN,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","Content-Type":"application/json"},...(body?{body:JSON.stringify(body)}:{})});return res;}
module.exports=async function handler(req,res){
 res.setHeader("Cache-Control","private, no-store");res.setHeader("X-Robots-Tag","noindex, nofollow");res.setHeader("X-Content-Type-Options","nosniff");
 if(!["GET","POST"].includes(req.method)){res.setHeader("Allow","GET, POST");return res.status(405).json({error:"Method not allowed"});}
 if(!process.env.OWNER_PORTAL_SECRET||process.env.OWNER_PORTAL_SECRET.length<32||!process.env.OWNER_GITHUB_TOKEN)return res.status(503).json({error:"Owner portal is not configured. Set the protected server credentials in Vercel."});
 if(!authenticated(req))return res.status(401).json({error:"Access denied."});
 if(req.method==="POST"&&req.headers.origin&&!["https://www.kiminouknox.com","https://kiminouknox.com"].includes(req.headers.origin))return res.status(403).json({error:"Invalid origin."});
 try{const get=await github("GET");if(!get.ok)return res.status(502).json({error:"Cannot read the current GitHub profile."});const current=await get.json();const profile=JSON.parse(Buffer.from(current.content,"base64").toString("utf8"));if(req.method==="GET")return res.status(200).json({profile,sha:current.sha});const raw=typeof req.body==="string"?req.body:JSON.stringify(req.body||{});if(raw.length>200000)return res.status(413).json({error:"Record too large."});const input=requestSchema.safeParse(JSON.parse(raw));if(!input.success)return res.status(400).json({error:"Invalid record: "+input.error.issues.map(i=>i.path.join(".")+": "+i.message).join("; ").slice(0,1000)});if(input.data.sha!==current.sha)return res.status(409).json({error:"The profile changed elsewhere. Sign out and reopen before saving."});const next={...profile,...input.data.profile,lastUpdated:new Date().toISOString().slice(0,10)};const put=await github("PUT",{message:"Update public profile through owner portal",content:Buffer.from(JSON.stringify(next,null,2)+"\n").toString("base64"),sha:current.sha,branch:"main"});if(!put.ok)return res.status(put.status===409?409:502).json({error:"GitHub did not accept the update."});const saved=await put.json();return res.status(200).json({profile:next,sha:saved.content.sha});}catch{return res.status(500).json({error:"Unable to complete the owner request."});}
};
