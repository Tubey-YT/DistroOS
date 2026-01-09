Kernel.registerCommand("ls", () => {
  Terminal.print((FS.tree[FS.cwd] || []).join(" "));
});
