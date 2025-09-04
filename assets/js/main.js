(function(){
  const $ = (s,root=document)=>root.querySelector(s);
  const $$ = (s,root=document)=>[...root.querySelectorAll(s)];

  // Theme
  const root = document.body;
  const saved = localStorage.getItem("theme");
  if(saved === "light") root.classList.add("light");
  $("#themeToggle").addEventListener("click", ()=>{
    root.classList.toggle("light");
    localStorage.setItem("theme", root.classList.contains("light") ? "light" : "dark");
  });

  // Year
  $("#year").textContent = new Date().getFullYear();

  // Projects render
  const grid = $("#projectGrid");
  (window.ZOHAIB_PROJECTS || []).forEach(p=>{
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${p.title}</h3>
      <p class="meta">${p.period} · ${p.stack.join(" · ")}</p>
      <p>${p.summary}</p>
      ${p.results?.length ? `<ul>${p.results.map(r=>`<li>${r}</li>`).join("")}</ul>` : ""}
      <div class="cta-row">
        ${p.links?.demo ? `<a class="btn" href="${p.links.demo}" target="_blank" rel="noreferrer">Live demo</a>` : ""}
        ${p.links?.repo ? `<a class="btn ghost" href="${p.links.repo}" target="_blank" rel="noreferrer">Code</a>` : ""}
      </div>
    `;
    grid.appendChild(card);
  });

  // Copy email
  $("#copyEmail").addEventListener("click", async ()=>{
    try{
      await navigator.clipboard.writeText("zohaibarshad485@gmail.com");
      $("#copyEmail").textContent = "Copied";
      setTimeout(()=>$("#copyEmail").textContent="Copy email", 1200);
    }catch(e){
      location.href = "mailto:zohaibarshad485@gmail.com";
    }
  });

  // Smooth scroll for in-page links
  $$('a[href^="#"]').forEach(a=>{
    a.addEventListener("click", e=>{
      const id = a.getAttribute("href");
      if(id.length > 1){
        e.preventDefault();
        const el = $(id);
        if(el) el.scrollIntoView({behavior:"smooth", block:"start"});
      }
    });
  });
})();
