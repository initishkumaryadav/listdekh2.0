document.addEventListener("DOMContentLoaded", () => {
    const listContainer = document.getElementById("collegeList");
    function updateSerialNumbers() {
      const cards = listContainer.querySelectorAll(".college-card");
      cards.forEach((card, index) => {
        const serial = card.querySelector(".serial-number");
        if (serial) serial.textContent = `${index + 1}.`;
      });
    }
    listContainer.addEventListener("click", function (e) {
      const button = e.target;
      const card = button.closest(".college-card");
      if (!card) return;
      if (button.classList.contains("delete")) {
        card.remove();
        updateSerialNumbers();
      }
      if (button.classList.contains("move-up")) {
        const prev = card.previousElementSibling;
        if (prev && prev.classList.contains("college-card")) {
          listContainer.insertBefore(card, prev);
          updateSerialNumbers();
        }
      }
      if (button.classList.contains("move-down")) {
        const next = card.nextElementSibling;
        if (next && next.classList.contains("college-card")) {
          listContainer.insertBefore(next, card);
          updateSerialNumbers();
        }
      }
    });
    updateSerialNumbers();
  });
  document.getElementById("printForm")?.addEventListener("submit", function (e) {
    const cards = document.querySelectorAll(".college-card");
    const data = [];

    cards.forEach(card => {
        const college = {
            Institute: card.querySelector("strong:nth-of-type(2)")?.innerText.trim(),
            AcademicProgram: card.querySelector("li:nth-of-type(1)")?.innerText.replace("Program:", "").trim()
        };
        data.push(college);
    });

    const input = document.getElementById("finalListInput");
    input.value = JSON.stringify(data);
});
document.getElementById("printForm")?.addEventListener("submit", function (e) {
  const cards = document.querySelectorAll(".college-card");
  const data = [];

  cards.forEach(card => {
      const college = {
          Institute: card.querySelector("strong:nth-of-type(2)")?.innerText.trim(),
          AcademicProgram: card.querySelector("li:nth-of-type(1)")?.innerText.replace("Program:", "").trim()
      };
      data.push(college);
  });

  document.getElementById("finalListInput").value = JSON.stringify(data);
});
