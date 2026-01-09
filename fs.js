const FS = {
  tree: {
    "/": ["home", "bin", "apps"],
    "/home": ["user"],
    "/home/user": ["readme.txt"],
    "/apps": ["editor"]
  },

  files: {
    "/home/user/readme.txt": "Welcome to WebLinux!\nType `help` to begin."
  },

  cwd: "/home/user"
};
