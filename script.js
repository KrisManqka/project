const $ = id => document.getElementById(id);

function calc(){
  const rev = +$("rev").value || 0, aov = +$("aov").value || 1;
  const lr = +$("lr").value, pr = +$("pr").value;
  const customers = Math.ceil(rev / aov);               // Formula 01
  const leads = Math.ceil(customers * 100 / lr);        // Formula 02
  const prospects = Math.ceil(leads * 100 / pr);        // Formula 03
  return {customers, leads, prospects};
}

function render(){
  const {customers, leads, prospects} = calc();
  $("nP").textContent = prospects; $("nL").textContent = leads; $("nC").textContent = customers;
  const pl = prospects ? leads*100/prospects : 0, pc = prospects ? customers*100/prospects : 0;
  $("pL").textContent = Math.round(pl) + "%"; $("pC").textContent = Math.round(pc) + "%";
  $("bL").style.width = pl + "%"; $("bC").style.width = pc + "%";
}

["rev","aov"].forEach(id => $(id).addEventListener("input", render));
render();
