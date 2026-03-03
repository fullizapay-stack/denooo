const modal = document.getElementById("modal");
const targetLimit = document.getElementById("target-limit");
const amountPay = document.getElementById("amount-to-pay");
const proceedBtn = document.getElementById("proceed-btn");
const cancelBtn = document.getElementById("cancel-btn");
const loading = document.getElementById("loading");
const result = document.getElementById("result");

// ←←← Add these two lines here (at the top of the file)
const idInput    = document.getElementById("id-number");
const phoneInput = document.getElementById("phone-number");

document.querySelectorAll(".select-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const option = btn.closest(".option");
    const limitText = option.querySelector(".limit-amount").textContent;
    const feeText   = option.querySelector(".fee-amount").textContent;

    targetLimit.textContent = limitText;
    amountPay.textContent   = feeText;

    loading.style.display = "none";
    result.style.display  = "none";
    proceedBtn.style.display = "block";
    cancelBtn.style.display  = "block";

    modal.style.display = "flex";
  });
});

proceedBtn.addEventListener("click", () => {
  proceedBtn.style.display = "none";
  cancelBtn.style.display  = "none";
  loading.style.display    = "block";

  // ────────────────────────────────────────────────
  // ADD THESE TWO LINES HERE ↓↓↓ (clear fields immediately)
  idInput.value    = "";
  phoneInput.value = "";
  // ────────────────────────────────────────────────

  setTimeout(() => {
    loading.style.display = "none";
    result.style.display  = "block";

    if (Math.random() > 0.3) {
      result.innerHTML = `Upgrade to ${targetLimit.textContent} requested!<br>Process takes up to 48 hours.<br>Listen for peep alert tone.`;
      result.style.color = "#10b981";
    } else {
      result.innerHTML = `Transaction failed.<br>Please try again later.`;
      result.style.color = "#ef4444";
    }
  }, 2200);
});

cancelBtn.addEventListener("click", () => modal.style.display = "none");
document.querySelector(".close").addEventListener("click", () => modal.style.display = "none");
modal.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });