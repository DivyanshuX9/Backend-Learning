async function generateDummy() {
    try {
      const res = await fetch("/generate");
      const data = await res.json();
      document.getElementById("output").textContent = JSON.stringify(data, null, 2);
    } catch (err) {
      document.getElementById("output").textContent = "Error: " + err.message;
    }
  }
  
async  function clearOutput() {
    try {
        const res = await fetch("/clear");
        const data = await res.text();
        document.getElementById("output").textContent = data;
      } catch (err) {
        document.getElementById("output").textContent = "Error: " + err.message;
      }
  }
  