Kernel.registerCommand("cat", ([file]) => {
  const path = FS.cwd + "/" + file;
  Terminal.print(FS.files[path] || "File not found");
});
