/*
 * 技能關係圖：左邊的技能連到右邊的作品。
 * 關係寫在 skills/index.html 每個按鈕的 data-to，填作品連結的 id（去掉 w-）。
 */
(function () {
  const map = document.querySelector(".map");
  const svg = map.querySelector("svg");
  const note = document.querySelector(".map-note");
  const skills = [...map.querySelectorAll(".skills button")];
  const works = [...map.querySelectorAll(".works a")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lines = skills.flatMap((skill) =>
    skill.dataset.to.split(" ").map((id) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      svg.append(path);
      return { skill, work: document.querySelector(`#w-${id}`), path };
    }),
  );

  function layout() {
    const origin = map.getBoundingClientRect();
    lines.forEach(({ skill, work, path }) => {
      const from = skill.getBoundingClientRect();
      const to = work.getBoundingClientRect();
      const x1 = from.right - origin.left;
      const y1 = from.top + from.height / 2 - origin.top;
      const x2 = to.left - origin.left;
      const y2 = to.top + to.height / 2 - origin.top;
      const middle = (x1 + x2) / 2;
      path.setAttribute("d", `M${x1} ${y1} C${middle} ${y1} ${middle} ${y2} ${x2} ${y2}`);
    });
  }

  function draw(path) {
    const length = path.getTotalLength();
    if (calm || !length) return;
    path.animate(
      [
        { strokeDasharray: length, strokeDashoffset: length },
        { strokeDasharray: length, strokeDashoffset: 0 },
      ],
      { duration: 700, easing: "cubic-bezier(.4,0,.2,1)" },
    );
  }

  function select(skill) {
    const linked = lines.filter((line) => line.skill === skill);
    map.classList.add("has-on");
    skills.forEach((button) => button.setAttribute("aria-pressed", button === skill));
    works.forEach((work) => {
      const on = linked.some((line) => line.work === work);
      work.classList.toggle("on", on);
      work.parentElement.classList.toggle("on", on);
    });
    lines.forEach(({ path }) => path.classList.remove("on"));
    linked.forEach(({ path }) => {
      path.classList.add("on");
      svg.append(path); // 移到最上層，才不會被灰線蓋住
      draw(path);
    });
    note.querySelector("strong").textContent = skill.textContent;
    note.querySelector("p").textContent = skill.dataset.note;
    note.querySelector(".tools").textContent = skill.dataset.tools;
  }

  skills.forEach((skill) => skill.addEventListener("click", () => select(skill)));
  layout();
  select(skills[0]);
  new ResizeObserver(layout).observe(map);
})();
