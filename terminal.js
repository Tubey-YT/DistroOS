const Terminal = {
  el: document.getElementById("terminal"),

  print(text = "") {
    this.el.innerHTML += text + "<br>";
  },

  clear() {
    this.el.innerHTML = "";
  },

  start() {
    this.print("WebLinux v0.1");
    this.prompt();
  },

  prompt() {
    const input = document.createElement("input");
    this.el.appendChild(input);
    input.focus();

    input.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        const cmd = input.value;
        this.print(`$ ${cmd}`);
        input.remove();
        Kernel.execute(cmd);
        this.prompt();
      }
    });
  }
};

setTimeout(() => {
  document.getElementById("boot").hidden = true;
  Terminal.el.hidden = false;
  Terminal.start();
}, 1500);
