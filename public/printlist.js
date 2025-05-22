document.getElementById("printForm").addEventListener("submit", function (e) {
    const cards = document.querySelectorAll(".college-card");
    const data = [];

    cards.forEach(card => {
        const id = card.dataset.id;
        const college = {
            Institute: card.querySelector("strong:nth-of-type(2)").innerText,
            AcademicProgram: card.querySelector("li:nth-of-type(1)").innerText.replace("Program: ", "")
        };
        data.push(college);
    });

    document.getElementById("finalListInput").value = JSON.stringify(data);
});
