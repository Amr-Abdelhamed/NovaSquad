window.onload = function () {
  const goalInput = document.getElementById("goal-input");
  const addGoalBtn = document.getElementById("add-goal");
  const goalList = document.getElementById("goal-list");

  addGoalBtn.addEventListener("click", function () {
    const goalText = goalInput.value.trim();
    if (goalText !== "") {
      const li = document.createElement("li");
      li.textContent = goalText;

      li.addEventListener("click", function () {
        li.classList.toggle("goal-done");
      });

      goalList.appendChild(li);
      goalInput.value = "";
    }
  });
};