module.exports = {
  apps: [
    {
      name: "dagone-backend",
      script: "pnpm",
      args: "--filter @dagone/backend start",
      interpreter: "none",
      cwd: __dirname,
    },
    {
      name: "dagone-frontend",
      script: "pnpm",
      args: "--filter @dagone/frontend start -p 3020 -H 127.0.0.1",
      interpreter: "none",
      cwd: __dirname,
    },
  ],
};
