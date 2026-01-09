Kernel.registerCommand("cd", ([dir]) => {
  const path = dir === ".."
    ? FS.cwd.split("/").slice(0, -1).join("/") || "/"
    : FS.cwd + "/" + dir;

  if (FS.tree[path]) {
    FS.cwd = path;
  } else {
    Terminal.print("No such directory");
  }
});
