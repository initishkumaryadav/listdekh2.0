document.addEventListener("DOMContentLoaded", function () {
    const categorySelect = document.getElementById("categorySel");
    const advRankLabel = document.getElementById("advRankLabel");
    const mainRankLabel = document.getElementById("mainRankLabel");
    categorySelect.addEventListener("change", function () {
      const selectedCategory = categorySelect.value;
      let labelText = "";
  
      switch (selectedCategory) {
        case "OPEN":
        case "OPEN (PwD)":
          labelText = "CRL Rank";
          break;
        case "OBC-NCL":
        case "OBC (PwD)":
          labelText = "OBC-NCL Category Rank";
          break;
        case "EWS":
        case "EWS (PwD)":
          labelText = "EWS Category Rank";
          break;
        case "SC":
        case "SC (PwD)":
          labelText = "SC Category Rank";
          break;
        case "ST":
        case "ST (PwD)":
          labelText = "ST Category Rank";
          break;
        default:
          labelText = "CRL Rank";
      }
  
      advRankLabel.textContent = `JEE Advanced ${labelText}:`;
      mainRankLabel.textContent = `JEE Main ${labelText}:`;
    });
  });
  