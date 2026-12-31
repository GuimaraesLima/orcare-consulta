registerProcessor('captura', class extends AudioWorkletProcessor {
  process([[som]]) { if (som) { const p = new Int16Array(som.length); for (let n = 0; n < p.length; n++) p[n] = Math.max(-1, Math.min(1, som[n])) * 32767; this.port.postMessage(p, [p.buffer]) } return true }
})
