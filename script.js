const out = document.querySelector(".calc__result");
const btns = document.querySelectorAll(".calc__btn");
btns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const value = btn.textContent.trim();
    if (value === "AC") {
      out.textContent = "";
    } else if (value === "=") {
      out.textContent = eval(out.textContent);
    } else if (btn.textContent == "Del") {
      out.textContent = out.textContent.slice(0, -1);
    } else {
      out.textContent += value;
    }
  });
});
