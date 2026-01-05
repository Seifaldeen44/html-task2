self.onmessage = function() {
    let result = 0;
    for(let i = 0; i < 500000000; i++) {
        result += i;
    }
    self.postMessage(result);
}