const $ = id => document.getElementById(id);
const resumeText = $("resumeText"), jobText = $("jobText");
const skills = ["HTML","CSS","JavaScript","TypeScript","React","Angular","Vue","Node.js","Express","Python","Java","C++","C","SQL","MongoDB","MySQL","PostgreSQL","Git","GitHub","REST API","API","Figma","UI/UX","Bootstrap","Tailwind CSS","PHP","Django","Flask","AWS","Azure","Docker","Kubernetes","Linux","Excel","PowerPoint","Communication","Leadership","Teamwork","Problem Solving","Project Management","Data Analysis","Machine Learning","Artificial Intelligence","TensorFlow","Pandas","NumPy","Cybersecurity","Networking","Agile","Testing","Jest","Selenium"];
let latestReport = null;
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function cleanText(s){return s.toLowerCase().replace(/[^a-z0-9+#./ -]/g," ")}
function countWords(s){return s.trim()?s.trim().split(/\s+/).length:0}
function foundSkills(text){const lower=cleanText(text);return skills.filter(skill=>{const k=cleanText(skill);return new RegExp("(^|[^a-z0-9])"+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^a-z0-9]|$)","i").test(lower)})}
function checksFor(text){
 const lower=text.toLowerCase();
 return [
  ["Contact details",/(email|@|phone|mobile|linkedin)/.test(lower),"Add a professional email and a contact number or LinkedIn profile."],
  ["Professional summary",/(summary|objective|profile)/.test(lower),"Add a 2–3 line summary that introduces your strengths and target role."],
  ["Work experience",/(experience|employment|internship|worked|developer at)/.test(lower),"If you have experience, internships or volunteering, describe your contribution."],
  ["Projects",/(projects?|portfolio|github)/.test(lower),"Include 1–3 relevant projects and explain what you built."],
  ["Education",/(education|degree|college|university|bachelor|diploma)/.test(lower),"Add your qualification, institution and graduation year."],
  ["Measurable impact",/(\d+%|\d+\+|\b\d+\s*(users|customers|projects|hours|members|clients))/i.test(text),"Where possible, add honest numbers to show the scale or result of your work."]
 ];
}
function makeTips(text, checks, missing, words){
 const tips=[];
 if(words<100)tips.push(["Add more detail","Your resume is quite short. Add relevant project, education and experience details without unnecessary filler."]);
 else if(words>750)tips.push(["Make it more concise","Your resume is lengthy. Remove repeated phrases and keep details relevant to the target role."]);
 else tips.push(["Keep it focused","Your resume length looks reasonable. Prioritize details that support your target role."]);
 const weak=checks.filter(x=>!x[1]);
 if(weak.length)tips.push(["Complete key sections","Consider adding: "+weak.slice(0,3).map(x=>x[0]).join(", ")+"."]);
 else tips.push(["Strengthen your evidence","Your key sections appear present. Add clear outcomes and project links where relevant."]);
 if(missing.length)tips.push(["Bridge the skill gap","If you genuinely have these skills, show them through a project or experience: "+missing.slice(0,4).join(", ")+"."]);
 else tips.push(["Show proof of skills","Connect your listed skills to specific projects, results or practical examples."]);
 tips.push(["Use clear action words","Start bullet points with verbs such as built, designed, improved, tested or organized—only when accurate."]);
 return tips;
}
function analyze(){
 const text=resumeText.value.trim(), jd=jobText.value.trim(), role=$("roleInput").value.trim();
 if(text.length<35){toast("Please paste a little more resume content first.");resumeText.focus();return}
 const detected=foundSkills(text), jdSkills=jd?foundSkills(jd):[], missing=jdSkills.filter(s=>!detected.includes(s));
 const match=jdSkills.length?Math.round(((jdSkills.length-missing.length)/jdSkills.length)*100):null;
 const words=countWords(text), checks=checksFor(text);
 let score=35+Math.min(detected.length*3,24)+checks.filter(x=>x[1]).length*6+(words>=100&&words<=750?8:words>=60?4:0);
 if(jd&&match!==null)score+=Math.round(match*.12);
 score=Math.max(0,Math.min(100,score));
 latestReport={role:role||"Not specified",score,detected,jdSkills,missing,match,words,checks,tips:makeTips(text,checks,missing,words)};
 render(latestReport);$("downloadBtn").disabled=false;$("report").scrollIntoView({behavior:"smooth",block:"start"});
}
function render(r){
 $("emptyState").classList.add("hidden");$("report").classList.remove("hidden");
 $("scoreValue").textContent=r.score;$("skillsValue").textContent=r.detected.length;$("wordsValue").textContent=r.words;$("matchValue").textContent=r.match===null?"—":r.match+"%";
 $("scoreRing").style.background=`conic-gradient(var(--cyan) ${r.score*3.6}deg,#30364a 0deg)`;
 $("scoreCaption").textContent=r.score>=80?"Strong starting point — keep refining.":r.score>=60?"Good foundation — a few improvements can help.":"Room to improve — start with the action plan.";
 $("skillChips").innerHTML=r.detected.length?r.detected.map(s=>`<span class="chip">${escapeHtml(s)}</span>`).join(""):'<span class="small-muted">No recognized skills found yet. Add a skills section using clear terms.</span>';
 $("missingChips").innerHTML=r.jdSkills.length?(r.missing.length?r.missing.map(s=>`<span class="chip missing">${escapeHtml(s)}</span>`).join(""):'<span class="chip">✓ All detected role skills overlap</span>'):'<span class="small-muted">Add a job description to see role-specific skill gaps.</span>';
 $("checksList").innerHTML=r.checks.map(c=>`<div class="check-row"><span class="check-icon ${c[1]?"good":"warn"}">${c[1]?"✓":"!"}</span><div class="check-copy"><strong>${c[0]}</strong><span>${c[1]?"Section or evidence detected":"Could not clearly detect this section"}</span></div><span class="check-state">${c[1]?"FOUND":"REVIEW"}</span></div>`).join("");
 $("tipsList").innerHTML=r.tips.map((t,i)=>`<div class="tip"><span class="tip-num">0${i+1}</span><div><strong>${t[0]}</strong><p>${t[1]}</p></div></div>`).join("");
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
resumeText.addEventListener("input",()=>$("resumeCount").textContent=resumeText.value.length.toLocaleString()+" characters");
$("fileInput").addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;if(!file.name.toLowerCase().endsWith(".txt")){toast("This demo currently supports TXT files only.");return}const reader=new FileReader();reader.onload=()=>{resumeText.value=reader.result;$("resumeCount").textContent=resumeText.value.length.toLocaleString()+" characters";toast("Resume text loaded successfully.")};reader.readAsText(file)});
const dz=$("dropzone");["dragenter","dragover"].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add("drag")}));["dragleave","drop"].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove("drag")}));dz.addEventListener("drop",e=>{const f=e.dataTransfer.files[0];if(f){$("fileInput").files=e.dataTransfer.files;$("fileInput").dispatchEvent(new Event("change"))}});
$("sampleBtn").addEventListener("click",()=>{resumeText.value=`ALEX MORGAN\nFrontend Developer\nEmail: alex.morgan@example.com | LinkedIn: linkedin.com/in/alexmorgan\n\nPROFESSIONAL SUMMARY\nEntry-level frontend developer interested in building accessible and responsive web experiences. Enjoys collaborating with teams and solving practical user problems.\n\nSKILLS\nHTML, CSS, JavaScript, React, Git, GitHub, Bootstrap, REST API, Figma, Communication, Problem Solving\n\nPROJECTS\nStudent Task Manager — Built a responsive task management interface using HTML, CSS and JavaScript. Added task filters and local storage to preserve tasks between sessions.\nPortfolio Website — Designed and developed a personal portfolio to showcase projects and contact information.\n\nEDUCATION\nDiploma in Computer Engineering — City Technical Institute, 2024\n\nEXPERIENCE\nFrontend Development Intern — Worked with a small team to improve website layouts, test responsive pages and fix interface issues.`;$("resumeCount").textContent=resumeText.value.length+" characters";$("roleInput").value="Frontend Developer";toast("Sample resume added. You can edit it before analysis.")});
$("analyzeBtn").addEventListener("click",analyze);
$("downloadBtn").addEventListener("click",()=>{if(!latestReport)return;const r=latestReport;const lines=["RESUMEPULSE — RESUME ANALYSIS REPORT","Target role: "+r.role,"Readiness snapshot: "+r.score+"/100","Skills found: "+(r.detected.join(", ")||"None detected"),"Word count: "+r.words,"Role skill match: "+(r.match===null?"Not calculated":r.match+"%"),"Skills to consider: "+(r.missing.join(", ")||"None / no job description supplied"),"","CONTENT CHECK",...r.checks.map(c=>(c[1]?"[FOUND] ":"[REVIEW] ")+c[0]+" — "+c[2]),"","ACTION PLAN",...r.tips.map((t,i)=>(i+1)+". "+t[0]+": "+t[1]),"","Note: Automated keyword-based demo. Not a hiring prediction."];const blob=new Blob([lines.join("\n")],{type:"text/plain"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="ResumePulse-Analysis-Report.txt";a.click();URL.revokeObjectURL(url);toast("Report exported.")});
function showModal(){$("howModal").classList.remove("hidden")}function hideModal(){$("howModal").classList.add("hidden")}
$("howBtn").addEventListener("click",showModal);$("closeModal").addEventListener("click",hideModal);$("gotIt").addEventListener("click",hideModal);$("howModal").addEventListener("click",e=>{if(e.target===$("howModal"))hideModal()});
