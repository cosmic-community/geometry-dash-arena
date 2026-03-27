const fs = require('fs')
const path = require('path')

const outDir = path.join(process.cwd(), '.next')
const publicScript = '<script src="/dashboard-console-capture.js"></script>'

function injectScriptIntoHtml(filePath) {
  const html = fs.readFileSync(filePath, 'utf8')
  if (html.includes(publicScript)) return

  const updated = html.replace('</head>', `${publicScript}</head>`)
  fs.writeFileSync(filePath, updated, 'utf8')
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return
  const entries = fs.readdirSync(dir)

  entries.forEach((entry) => {
    const fullPath = path.join(dir, entry)
    const stat = fs.statSync(fullPath)

    if (stat.isDirectory()) {
      walkDir(fullPath)
    } else if (entry.endsWith('.html')) {
      injectScriptIntoHtml(fullPath)
    }
  })
}

walkDir(outDir)