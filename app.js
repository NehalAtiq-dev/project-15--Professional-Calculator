  const input = document.getElementById("inputbox");
    const buttons = document.querySelectorAll(".buttons button");
    let expression = "";

    buttons.forEach(button => {
      button.addEventListener("click", (e) => {
        const value = e.target.innerText;

        if (value === "AC") {
          expression = "";
          input.innerText = "0";
        } else if (value === "DEL") {
          expression = expression.slice(0, -1);
          input.innerText = expression || "0";
        } else if (value === "=") {
          try {
            const evalExp = expression.replace(/%/g, "/100");
            const result = eval(evalExp);
            input.innerText = result;
            expression = result.toString();
          } catch {
            input.innerText = "Error";
            expression = "";
          }
        } else {
          expression += value;
          input.innerText = expression;
        }
      });
    });