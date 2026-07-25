const fs = require('fs');
const path = require('path');

// Ensure native binaries have executable permissions on Unix environments
const binDir = path.join(__dirname);
const linuxBin = path.join(binDir, 'pphlx-linux');
const macosBin = path.join(binDir, 'pphlx-macos');

[linuxBin, macosBin].forEach((binPath) => {
  if (fs.existsSync(binPath)) {
    try {
      fs.chmodSync(binPath, 0o755);
    } catch (err) {
      // Ignore permission errors if not supported by host OS
    }
  }
});
