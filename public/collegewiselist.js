    const categorySelect = document.getElementById('categorySel');
    const advRankLabel = document.getElementById('advRankLabel');
    
    categorySelect.addEventListener('change', function() {
      const selectedCategory = categorySelect.value;
      let categoryText = '';
  
      if (selectedCategory === 'OPEN' || selectedCategory === 'OPEN (PwD)') {
        categoryText = 'CRL Rank';
      } else if (selectedCategory === 'OBC-NCL' || selectedCategory === 'OBC (PwD)') {
        categoryText = 'OBC-NCL Category Rank';
      } else if (selectedCategory === 'EWS' || selectedCategory === 'EWS (PwD)') {
        categoryText = 'EWS Category Rank';
      } else if (selectedCategory === 'SC' || selectedCategory === 'SC (PwD)') {
        categoryText = 'SC Category Rank';
      } else if (selectedCategory === 'ST' || selectedCategory === 'ST (PwD)') {
        categoryText = 'ST Category Rank';
      }
  
      advRankLabel.textContent = `Enter Your ${categoryText}:`;
    });
