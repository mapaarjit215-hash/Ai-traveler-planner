const generateBtn = document.getElementById("generate");
const result = document.getElementById("result");
const loading = document.getElementById("loading");
const themeBtn = document.getElementById("themeBtn");

// Dark Mode

themeBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

themeBtn.innerHTML =
document.body.classList.contains("dark")
? "☀️"
: "🌙";

});

// Generate Button

generateBtn.addEventListener("click", generateTrip);

// Get Selected Interests

function getInterests(){

const checked=document.querySelectorAll(".interest-grid input:checked");

let interests=[];

checked.forEach(item=>{

interests.push(item.value);

});

return interests.join(", ");

}

async function generateTrip(){

const from=document.getElementById("from").value;

const destination=document.getElementById("destination").value;

const startDate=document.getElementById("startDate").value;

const endDate=document.getElementById("endDate").value;

const travellers=document.getElementById("travellers").value;

const budget=document.getElementById("budget").value;

const currency=document.getElementById("currency").value;

const style=document.getElementById("style").value;

const hotel=document.getElementById("hotel").value;

const food=document.getElementById("food").value;

const weather=document.getElementById("weather").value;

const transport=document.getElementById("transport").value;

const interests=getInterests();

if(
!from ||
!destination ||
!startDate ||
!endDate ||
!budget
){

alert("Please fill all required fields.");

return;

}

loading.classList.remove("hidden");

result.innerHTML="";

const prompt=`

You are an expert AI Travel Planner.

Create a beautiful travel plan.

Starting Location:
${from}

Destination:
${destination}

Travel Dates:
${startDate} to ${endDate}

Travellers:
${travellers}

Maximum Budget:
${budget} ${currency}

Travel Style:
${style}

Hotel Preference:
${hotel}

Food Preference:
${food}

Preferred Weather:
${weather}

Transportation:
${transport}

Interests:
${interests}

Generate the answer using markdown.

Include these sections.

# Trip Overview

# Best Time

# Transportation

# Hotels

# Budget Breakdown

# Day Wise Itinerary

# Tourist Attractions

# Famous Foods

# Shopping

# Weather Tips

# Packing Checklist

# Safety Tips

# Hidden Gems

# Money Saving Tips

# Final Recommendation

`;
try{

const response=await fetch(

"https://api.groq.com/openai/v1/chat/completions",

{

method:"POST",

headers:{

"Content-Type":"application/json",

"Authorization":"Bearer "+API_KEY

},

body:JSON.stringify({

model:"llama-3.3-70b-versatile",

messages:[

{

role:"user",

content:prompt

}

],

temperature:0.7

})

}

);

const data=await response.json();

loading.classList.add("hidden");

let text=data.choices[0].message.content;

// Markdown formatting

text=text.replace(/^### (.*)$/gm,"<h3>$1</h3>");

text=text.replace(/^## (.*)$/gm,"<h2>$1</h2>");

text=text.replace(/^# (.*)$/gm,"<h1>$1</h1>");

text=text.replace(/\\(.?)\\*/g,"<strong>$1</strong>");

text=text.replace(/\n/g,"<br>");

result.innerHTML=text;

}catch(error){

loading.classList.add("hidden");

result.innerHTML=`

<h2>❌ Error</h2>

<p>${error.message}</p>

`;


}

}



