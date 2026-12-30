const $ = id => document.getElementById(id);
const rs = n => "₹" + Number(n).toFixed(2);
let items = [];
let saved = null;   // save ho chuka bill (dobara save na ho)
let busy = false;

function cell(tr, text) {
  const td = tr.insertCell();
  td.textContent = text;
  return td;
}

function button(td, text, onClick) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = text;
  b.className = "plain";
  b.onclick = onClick;
  td.appendChild(b);
}

function render() {
  $("items").innerHTML = "";
  items.forEach((item, index) => {
    const tr = $("items").insertRow();
    [item.name, item.qty, item.price.toFixed(2), (item.qty * item.price).toFixed(2)]
      .forEach(v => cell(tr, v));
    const td = cell(tr, "");
    td.className = "no-print";
    if (!saved) button(td, "×", () => { items.splice(index, 1); render(); });
  });
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const discount = Number($("discount").value) || 0;
  $("subtotal").textContent = rs(subtotal);
  $("discountShow").textContent = rs(discount);
  $("total").textContent = rs(Math.max(subtotal - discount, 0));
  $("payShow").textContent = $("payment").value;
  $("meta").textContent = saved ? `Bill No: ${saved.id} | ${saved.created}` : "Naya bill";
  $("discount").disabled = $("payment").disabled = !!saved;
}

function clearBill() {
  items = [];
  saved = null;
  $("itemForm").reset();
  $("discount").value = "";
  $("payment").value = "Cash";
  $("msg").textContent = "";
  render();
  $("name").focus();
}

function show(bill) {
  saved = bill;
  items = bill.items;
  $("discount").value = bill.discount;
  $("payment").value = bill.payment;
  render();
}

async function api(url, options) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

async function loadHistory() {
  const bills = await api("/api/bills");
  $("history").innerHTML = "";
  bills.forEach(b => {
    const tr = $("history").insertRow();
    [`#${b.id}  ${b.created}`, b.payment, rs(b.total)].forEach(v => cell(tr, v));
    button(cell(tr, ""), "Dekhein", async () => show(await api("/api/bills/" + b.id)));
  });
}

$("itemForm").onsubmit = e => {
  e.preventDefault();
  if (saved) clearBill_keepInput();
  const name = $("name").value.trim();
  if (!name) return;
  items.push({ name, qty: parseInt($("qty").value, 10), price: Number($("price").value) });
  $("itemForm").reset();
  $("name").focus();
  render();
};

// save bill ke baad naya item daalne par naya bill shuru ho
function clearBill_keepInput() {
  saved = null;
  items = [];
  $("discount").value = "";
  $("payment").value = "Cash";
}

$("print").onclick = async () => {
  if (busy) return;
  if (!items.length) { $("msg").textContent = "Pehle item add karein."; return; }
  busy = true;
  try {
    if (!saved) {
      show(await api("/api/bills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, discount: $("discount").value, payment: $("payment").value })
      }));
      loadHistory();
    }
    $("msg").textContent = `Bill No ${saved.id} save ho gaya.`;
    window.print();
  } catch (err) {
    $("msg").textContent = err.message;
  } finally {
    busy = false;
  }
};

$("discount").oninput = $("payment").onchange = render;
$("clear").onclick = $("newBill").onclick = clearBill;
render();
loadHistory();
