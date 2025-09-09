var power = false;
var fanSpeed = 0;
var temperature = 24;

function togglePower() {
  if (power) {
    power = false;
    fanSpeed = 0;
    alert("تم إيقاف التكييف");
  } else {
    power = true;
    alert("تم تشغيل التكييف");
  }
  updateStatus();
}

function setFanSpeed(speed) {
  if (power) {
    if (speed >= 1 && speed <= 3) {
      fanSpeed = speed;
      alert("تم ضبط سرعة المروحة على " + speed);
    } else {
      alert("سرعة غير صحيحة");
    }
  } else {
    alert("يرجى تشغيل التكييف أولاً");
  }
  updateStatus();
}

function adjustTemp(direction) {
  if (power) {
    if (direction === "up") {
      if (temperature < 30) {
        temperature++;
        alert("تم زيادة درجة الحرارة إلى " + temperature + "°C");
      } else {
        alert("وصلت لأقصى درجة حرارة");
      }
    } else if (direction === "down") {
      if (temperature > 16) {
        temperature--;
        alert("تم خفض درجة الحرارة إلى " + temperature + "°C");
      } else {
        alert("وصلت لأدنى درجة حرارة");
      }
    }
  } else {
    alert("يرجى تشغيل التكييف أولاً");
  }
  updateStatus();
}

function updateStatus() {
  var statusDiv = document.getElementById("status");
  statusDiv.innerHTML =
    "الطاقة: " +
    (power ? "تشغيل" : "إيقاف") +
    "<br>" +
    "سرعة المروحة: " +
    fanSpeed +
    "<br>" +
    "درجة الحرارة: " +
    temperature +
    "°C";
}
