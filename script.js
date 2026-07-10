"use strict";

const couples = [
  { id: "juliana-ale", name: "Juliana e Ale", total: 265.56 },
  { id: "bruno-ellen", name: "Bruno e Ellen", total: 265.56 },
  { id: "claudia-flavio", name: "Claudia e Flávio", total: 265.56 },
  { id: "rodrigo-fernanda", name: "Rodrigo e Fernanda", total: 265.56 },
  { id: "pri-montanha", name: "Pri e Montanha", total: 351.11 },
  { id: "silviani-luciano", name: "Silviani e Luciano", total: 265.55 },
  { id: "kemy-guapo", name: "Kemy e Guapo", total: 265.55 },
  { id: "guilherme-bianca", name: "Guilherme e Bianca", total: 100.00 },
  { id: "alexandre-luana", name: "Alexandre e Luana", total: 85.55 }
];

const STORAGE_KEY = "controle-churrasco-pagos-v1";

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function loadPaidStatus() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch (error) {
    console.warn("Não foi possível ler as marcações salvas.", error);
    return {};
  }
}

function savePaidStatus(status) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(status));
  } catch (error) {
    console.warn("Não foi possível salvar as marcações.", error);
  }
}

let paid = loadPaidStatus();

function render() {
  const body = document.getElementById("payments");
  body.innerHTML = "";

  let paidTotal = 0;
  let paidCount = 0;

  couples.forEach((couple) => {
    const isPaid = Boolean(paid[couple.id]);

    if (isPaid) {
      paidTotal += couple.total;
      paidCount += 1;
    }

    const row = document.createElement("tr");
    if (isPaid) row.classList.add("paid");

    const nameCell = document.createElement("td");
    nameCell.textContent = couple.name;

    const totalCell = document.createElement("td");
    totalCell.className = "money";
    const totalStrong = document.createElement("strong");
    totalStrong.textContent = formatCurrency(couple.total);
    totalCell.appendChild(totalStrong);

    const checkCell = document.createElement("td");
    checkCell.className = "check";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isPaid;
    checkbox.setAttribute("aria-label", `Marcar ${couple.name} como pago`);

    checkbox.addEventListener("change", (event) => {
      paid[couple.id] = event.target.checked;
      savePaidStatus(paid);
      render();
    });

    checkCell.appendChild(checkbox);
    row.append(nameCell, totalCell, checkCell);
    body.appendChild(row);
  });

  const grandTotal = couples.reduce((sum, couple) => sum + couple.total, 0);

  document.getElementById("grandTotal").textContent = formatCurrency(grandTotal);
  document.getElementById("paidTotal").textContent = formatCurrency(paidTotal);
  document.getElementById("pendingTotal").textContent = formatCurrency(grandTotal - paidTotal);
  document.getElementById("paidCount").textContent = String(paidCount);
  document.getElementById("pendingCount").textContent = String(couples.length - paidCount);
}

document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  const confirmed = window.confirm("Deseja limpar todas as marcações de pagamento?");

  if (confirmed) {
    paid = {};
    localStorage.removeItem(STORAGE_KEY);
    render();
  }
});

render();
