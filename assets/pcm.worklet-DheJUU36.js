// Hands the sound of the microphone to the page in pieces of about a quarter of a second.
class Tap extends AudioWorkletProcessor {
  constructor() { super(); this.buf = new Float32Array(4096); this.n = 0 }
  process(inputs) {
    const x = inputs[0] && inputs[0][0]
    if (x) for (let i = 0; i < x.length; i++) { this.buf[this.n++] = x[i]; if (this.n === this.buf.length) { this.port.postMessage(this.buf, [this.buf.buffer]); this.buf = new Float32Array(4096); this.n = 0 } }
    return true
  }
}
registerProcessor('pw-tap', Tap)
