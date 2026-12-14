const fs = require('fs')
const js = fs.readFileSync('C:/Users/shahb/AppData/Local/Temp/mt.js', 'utf8')
const needles = ['Your balance', 'mt-story-hub', 'finally', 'Find my royalties', 'monetunes-icon', 'favicon']
for (const n of needles) {
  let i = 0
  let count = 0
  while ((i = js.indexOf(n, i)) !== -1 && count < 3) {
    console.log('\n==== ' + n + ' @ ' + i + ' ====')
    console.log(js.slice(Math.max(0, i - 180), i + 420))
    i += n.length
    count++
  }
}
