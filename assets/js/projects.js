/* 作品篩選：分類寫在每件作品的 data-cat，可以填多個，用空格分開 */
(function () {
  const buttons = document.querySelectorAll(".filter button");
  const works = document.querySelectorAll(".work");

  function filter(selected) {
    const category = selected.dataset.cat;
    buttons.forEach((button) => button.setAttribute("aria-pressed", button === selected));
    works.forEach((work) => {
      work.hidden = category !== "all" && !work.dataset.cat.split(" ").includes(category);
    });
  }

  buttons.forEach((button) => button.addEventListener("click", () => filter(button)));
})();
