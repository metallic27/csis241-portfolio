// COPPERLINE // Production telemetry
// The shift plan expects 60 rotors per minute.
// The output belt counted 48 rotors per minute.
// Expected after repair: RUNNING, 48 / 60, 80% efficiency.

const product = "Rotors";
const targetPerMinute = 60;
const actualPerMinute = 48;

let lineStatus = "STANDBY";
lineStatus = "RUNNING";

const efficiency = Math.round(actualPerMinute / targetPerMinute * 100);

console.log("Product:", product);
console.log("Line status:", lineStatus);
console.log("Output:", actualPerMinute, "/", targetPerMinute, "per minute");
console.log("Efficiency:", efficiency + "%");
// Proficient: manual accessibility check results
const buttonsKeyboardReachable = true;
const visibleKeyboardFocus = true; // set to false 
const diagramHasAltText = false;
const headingOrderValid = true;
const issuesFound = 1; // update to 2 

console.log("Buttons keyboard reachable:", buttonsKeyboardReachable);
console.log("Visible keyboard focus:", visibleKeyboardFocus);
console.log("Diagram has alt text:", diagramHasAltText);
console.log("Heading order valid:", headingOrderValid);
console.log("Issues found:", issuesFound);
// ADVANCED ONLY: append this BELOW your fixed telemetry and accessibility logs.

const modeReadout = document.querySelector("#mode-readout");
const powerReadout = document.querySelector("#power-readout");
const modeLight = document.querySelector("#mode-light");

function setPowerMode(mode) {
  let label = "";
  let megawatts = 0;

  if (mode === "eco") {
    label = "ECO MODE";
    megawatts = 45;
  } else if (mode === "standard") {
    label = "STANDARD MODE";
    megawatts = 72;
  } else if (mode === "overclock") {
    label = "OVERCLOCK MODE";
    megawatts = 112;
  } else {
    label = "STANDBY";
    megawatts = 0;
  }

  modeReadout.textContent = label;
  powerReadout.textContent = megawatts + " MW";
  modeLight.dataset.mode = mode;
}

document.querySelector("#eco-button").addEventListener("click", () => setPowerMode("eco"));
document.querySelector("#standard-button").addEventListener("click", () => setPowerMode("standard"));
document.querySelector("#overclock-button").addEventListener("click", () => setPowerMode("overclock"));