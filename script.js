const $ = id => document.getElementById(id);
const tip = $("tip");

function calc(){
  const rev = +$("rev").value || 0, aov = +$("aov").value || 1;
  const lr = +$("lr").value, pr = +$("pr").value;
  const customers = Math.ceil(rev / aov);               // Formula 01
  const leads = Math.ceil(customers * 100 / lr);        // Formula 02
  const prospects = Math.ceil(leads * 100 / pr);        // Formula 03
  return {customers, leads, prospects};
}

function monthsBetween(){
  const s = new Date($("start").value), e = new Date($("end").value);
  if (isNaN(s) || isNaN(e) || e <= s) return 6;
  const m = (e.getFullYear()-s.getFullYear())*12 + (e.getMonth()-s.getMonth()) + (e.getDate() >= s.getDate() ? 0 : -1);
  return Math.min(12, Math.max(1, m || 1));
}

function render(){
  const {customers, leads, prospects} = calc();
  const lr = +$("lr").value, pr = +$("pr").value;
  $("nP").textContent = prospects; $("nL").textContent = leads; $("nC").textContent = customers;
  const pl = prospects ? leads*100/prospects : 0, pc = prospects ? customers*100/prospects : 0;
  $("pL").textContent = Math.round(pl) + "%"; $("pC").textContent = Math.round(pc) + "%";
  $("bL").style.width = pl + "%"; $("bC").style.width = pc + "%";
  $("vLr").textContent = lr.toFixed(2) + "%"; $("vPr").textContent = pr.toFixed(2) + "%";

  const n = monthsBetween(), box = $("bars");
  box.innerHTML = "";
  for (let i = 1; i <= n; i++){
    const f = i / n;
    const p = Math.round(prospects*f), l = Math.round(leads*f), c = Math.round(customers*f);
    const row = document.createElement("div"); row.className = "row";
    row.innerHTML = `<span class="m">${i}</span><div class="bar">
      <i class="p" style="width:${prospects ? p/prospects*100 : 0}%"></i>
      <i class="l" style="width:${prospects ? l/prospects*100 : 0}%"></i>
      <i class="c" style="width:${prospects ? c/prospects*100 : 0}%"></i></div>`;
    const bar = row.querySelector(".bar");
    bar.addEventListener("mousemove", ev => {
      const r = $("bars").parentElement.getBoundingClientRect();
      tip.style.display = "block";
      tip.style.left = (ev.clientX - r.left + 12) + "px";
      tip.style.top = (ev.clientY - r.top - 10) + "px";
      tip.innerHTML = `Month #${i}<br>Prospects: ${p}<br>Leads: ${l}<br>Customers: ${c}`;
    });
    bar.addEventListener("mouseleave", () => tip.style.display = "none");
    box.appendChild(row);
  }
}

["start","end","rev","aov","lr","pr"].forEach(id => $(id).addEventListener("input", render));
render();
