document.querySelectorAll('.product-card').forEach(card => {
  const minusBtn = card.querySelector('.minus');
  const plusBtn = card.querySelector('.plus');
  const countSpan = card.querySelector('.count');

  plusBtn.addEventListener('click', () => {
    let count = parseInt(countSpan.textContent);
    countSpan.textContent = count + 1;
  });

  minusBtn.addEventListener('click', () => {
    let count = parseInt(countSpan.textContent);
    if (count > 0) {
      countSpan.textContent = count - 1;
    }
  });
});