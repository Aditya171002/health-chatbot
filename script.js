function sendMessage() {
    let inputField = document.getElementById("userInput");
    let input = inputField.value.trim();
    let chatbox = document.getElementById("chatbox");
  
    if (input === "") return;
  
    chatbox.innerHTML += `<div class="message user">You: ${input}</div>`;
  
    let response = getBotResponse(input.toLowerCase());
  
    setTimeout(() => {
      chatbox.innerHTML += `<div class="message bot">Bot: ${response}</div>`;
      chatbox.scrollTop = chatbox.scrollHeight;
    }, 500);
  
    inputField.value = "";
  }
  
  function getBotResponse(input) {
  
    // greetings
    if (input.includes("hi") || input.includes("hello")) {
      return "Hello! Tell me your symptoms and I'll try to help.";
    }
  
    // fever
    if (input.includes("fever")) {
      return "You may have a fever. Stay hydrated, rest, and monitor your temperature.";
    }
  
    // cold / cough
    if (input.includes("cold") || input.includes("cough")) {
      return "It might be a cold. Drink warm fluids and take rest.";
    }
  
    // headache
    if (input.includes("headache")) {
      return "Headaches can be due to stress or dehydration. Try resting and drinking water.";
    }
  
    // stomach issues
    if (input.includes("stomach") || input.includes("pain")) {
      return "Avoid spicy food and stay hydrated. If pain persists, consult a doctor.";
    }
  
    // tired / weakness
    if (input.includes("tired") || input.includes("weak")) {
      return "You might need rest or proper nutrition. Ensure you are eating well and sleeping enough.";
    }
  
    // covid-like
    if (input.includes("covid") || input.includes("loss of smell")) {
      return "These could be COVID-like symptoms. Please consider testing and isolating.";
    }
  
    return "I'm not fully sure. Please consult a doctor for accurate diagnosis.";
  }