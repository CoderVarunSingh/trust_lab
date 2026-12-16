fetch("https://trust-lab.onrender.com/api/tests/all")
  .then(res => res.text())
  .then(text => console.log("Response:", text))
  .catch(err => console.error("Error:", err));
