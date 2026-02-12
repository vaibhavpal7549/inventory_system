const os = require('os');
const path = require('path');
const fs = require('fs');

const platform = os.platform();
const cpuCores = os.cpus().length;
const totalMemory = os.totalmem();
const freeMemory = os.freemem();
const currentDir = process.cwd();
const absolutePath = path.resolve(__filename);

const report = `
System Information Report
--------------------------
Platform: ${platform}
CPU Cores: ${cpuCores}
Total Memory: ${totalMemory}
Free Memory: ${freeMemory}
Current Working Directory: ${currentDir}
Absolute File Path: ${absolutePath}
`;

console.log(report);

fs.writeFileSync('system_report.txt', report);

