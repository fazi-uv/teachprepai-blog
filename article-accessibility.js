/* Accessible FAQ accordion; content stays readable when JavaScript is unavailable. */
document.querySelectorAll('.faq-item').forEach(function (item, i) {
  const button = item.querySelector('.faq-q');
  const answer = item.querySelector('.faq-a');
  if (!button || !answer) return;
  if (!answer.id) answer.id = 'article-faq-answer-' + (i + 1);
  button.type = 'button';
  button.setAttribute('aria-controls', answer.id);
  const sync = function () {
    button.setAttribute('aria-expanded', String(item.classList.contains('open')));
  };
  sync();
  item.classList.add('faq-enhanced');
  button.addEventListener('click', function () {
    item.classList.toggle('open');
    sync();
  });
});
