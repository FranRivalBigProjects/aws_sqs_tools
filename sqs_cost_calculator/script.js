function calc(){
let msgs=parseFloat(document.getElementById('a').value)||0;
let size=parseFloat(document.getElementById('b').value)||0;
let rate=parseFloat(document.getElementById('c').value)||0;

// simplified model
let cost = msgs * 0.40;
let throughput = rate * size;

let level = cost < 20 ? "Low cost ✅" :
            cost < 100 ? "Moderate cost ⚖️" :
            "High cost ⚠️";

let insights = "";
if(msgs > 100) insights += "High message volume. Optimize batching.<br>";
if(size > 256) insights += "Large messages. Consider compression.<br>";
if(rate > 1000) insights += "High throughput. Monitor scaling.<br>";

document.getElementById('result').innerHTML =
"Total Cost: $" + cost.toFixed(2) + "<br><br>" +
"Throughput Score: " + throughput.toFixed(0) + "<br><br>" +
level + "<br><br>" + insights;
}
