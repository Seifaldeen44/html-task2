self.onmessage = async function() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const data = await response.json();
    self.postMessage(data);
}