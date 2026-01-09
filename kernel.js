const Kernel = {
  commands: {},

  registerCommand(name, fn) {
    this.commands[name] = fn;
  },

  execute(input) {
    const parts = input.trim().split(" ");
    const cmd = parts[0];
    const args = parts.slice(1);

    if (this.commands[cmd]) {
      this.commands[cmd](args);
    } else {
      Terminal.print("command not found");
    }
  }
};
