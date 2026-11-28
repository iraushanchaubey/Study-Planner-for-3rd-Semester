/* Entry point: apply saved theme, build topics, first render. */
if(S.th)document.documentElement.dataset.theme=S.th;
build();render(1);
