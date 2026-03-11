// simulate.js
function simulateRandom(nNumbers = 5, nRequests = 50) {
  const counts = Array(nNumbers).fill(0)
  for (let i = 0; i < nRequests; i++) {
    const idx = Math.floor(Math.random() * nNumbers)
    counts[idx]++
  }
  return counts
}

function simulateWRR(nNumbers = 5, nRequests = 50) {
  const counts = Array(nNumbers).fill(0)
  for (let i = 0; i < nRequests; i++) {
    // pick least served (tie-breaker lowest index)
    let min = counts[0], idx = 0
    for (let j = 1; j < nNumbers; j++) {
      if (counts[j] < min) { min = counts[j]; idx = j }
    }
    counts[idx]++
  }
  return counts
}

function print(title, arr) {
  console.log(title)
  arr.forEach((c, i) => console.log(`#${i+1}: ${c}`))
  const total = arr.reduce((s,x)=>s+x,0)
  console.log('Total', total)
  console.log('----------------')
}

const nNumbers = 5
const nRequests = 50

console.log('Simulación:', nNumbers, 'números -', nRequests, 'requests\n')

const randomRes = simulateRandom(nNumbers, nRequests)
const wrrRes = simulateWRR(nNumbers, nRequests)

print('Random:', randomRes)
print('WRR:', wrrRes)
