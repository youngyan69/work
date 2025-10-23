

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
        if (data.result !== undefined){
          document.getElementById('display').value = data.result;
        }else if (data.error){
           document.getElementById('display').value = data.error;
        }
        console.log(data.result);
      })
      
      .catch(error => {
    document.getElementById('display').value = 'Error';
    console.error('Fetch error:', error);
  });

    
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


  