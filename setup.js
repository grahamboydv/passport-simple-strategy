const { execSync } = require('child_process');
const fs = require('fs');

if (!fs.existsSync(".env")) {
  fs.copyFileSync(".env.example", ".env");
  process.env.APP_PATH=process.cwd();
}

require('dotenv').config();

function run(cmd, cwd = process.cwd()) {
  execSync(cmd, { cwd, stdio: 'ignore' });
}

if (!fs.existsSync("node_modules")) {
  run('npm install');
}
