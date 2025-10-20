

function appendValue(value) {
  const display = document.getElementById('display');
  display.value += value;
}

function clearDisplay() {
   const display = document.getElementById('display');
  display.value = '';
}

function calculate() {
  const display = document.getElementById('display');

  try {
      fetch("calculate.php", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
      body: JSON.stringify({ expr: display.value })
      })
      .then(response => response.json())
      .then(data => {
        console.log("display.value", data.result);
      })
    
  } catch (error) {
    display.value = 'Error';
  }
}


document.addEventListener('keydown', function(event) {
  const key = event.key;

  if (/[0-9+\-*/().]/.test(key)) {
    appendValue(key); 
  }
  if (key === 'Enter') {
    calculate(); 
  }
  if (key === '='){
    calculate();
  }

  if (key === 'Backspace') {
    display.value = display.value.slice(0, -1); 
    event.preventDefault(); 
  }

  if (key === 'Escape') {
    clearDisplay(); 
  }
});


  