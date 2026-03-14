var sliderBase;
var sliderPower;

var numberDisplayDropdown;

const titleSize = 50;
const standardTextSize = 25;
const behaviorTextSize = 40;
const sliderWidth = 250;
const padding = 20;

const numChars = "0123456789abcdef"

var behaviors;
var inconsolata;

async function setup() {
    inconsolata = loadFont("./assets/Inconsolata-Medium.ttf");
    textFont(inconsolata);
    createCanvas(windowWidth, windowHeight);

    sliderBase = createSlider(2, 16, 2, 1);
    sliderBase.position(windowWidth/2 - sliderWidth - 2 *padding, titleSize + 3 * padding + standardTextSize);
    sliderBase.size(sliderWidth, 10);
    sliderBase.value(8);

    sliderBase.input(baseChanged);

    sliderPower = createSlider(2, 6, 2, 1);
    sliderPower.position(windowWidth/2 + 2*padding, titleSize + 3 * padding + standardTextSize);
    sliderPower.size(sliderWidth, 10);
    sliderPower.value(2);

    numberDisplayDropdown = createSelect();
    numberDisplayDropdown.option("Base 10")
    numberDisplayDropdown.option("Selected Base")
    numberDisplayDropdown.position(windowWidth/4, 50);
    numberDisplayDropdown.size(100, 25);
    numberDisplayDropdown.selected('Base 10');
    
    await fetch('/assets/behaviors.json')
    .then((response) => response.json())
    .then((json) => behaviors = json);
}

function draw() {
    background(color(255, 243, 163));
    fill(color(70, 110, 255));
    textSize(titleSize);
    textAlign(CENTER, CENTER);

    text("Happy Number Explorer", windowWidth / 2, titleSize/2 + padding)

    textSize(standardTextSize);
    text("Base: " + sliderBase.value(), windowWidth/2 - 2*padding - sliderWidth/2, titleSize + 3*padding)
    text("Power: " + sliderPower.value(), windowWidth/2 + 2*padding + sliderWidth/2, titleSize + 3*padding)
    
 

    push()
    textSize(behaviorTextSize)

    let y_pos = 8 * padding + titleSize + standardTextSize 
    for (const behavior of (numberDisplayDropdown.value() == "Selected Base")? behaviors[true][sliderBase.value()][sliderPower.value()] : behaviors[false][sliderBase.value()][sliderPower.value()]){
        let to_display = "";

        for (const element of behavior){
            to_display += element + " → "
        }
        to_display += behavior[0];
        
        text(to_display, windowWidth/2, y_pos)
        y_pos += padding + behaviorTextSize
    }
    pop();
    let frameTime = deltaTime; 
    //text("Frame p s: " + (1000.0 / frameTime).toFixed(0) + " fps", 100, 100);
}

function windowResized(_event){
    resizeCanvas(windowWidth, windowHeight + 200);
    sliderBase.position(windowWidth/2 - sliderWidth - 2*padding, titleSize + 3 * padding + standardTextSize);
    sliderPower.position(windowWidth/2 + 2*padding, titleSize + 3 * padding + standardTextSize);
}

function baseChanged(){
    let pow_amt = Object.keys(behaviors[true][sliderBase.value().toString()]).length;
    let old_value = sliderPower.value();

    sliderPower.remove()
    sliderPower = createSlider(2, pow_amt, 2, 1);
    sliderPower.position(windowWidth/2 + 2*padding, titleSize + 3 * padding + standardTextSize);
    sliderPower.size(sliderWidth, 10);
    sliderPower.value(old_value);
}

function to_selected_base(n){
    let a = int(n);
    let toReturn = "";
    let base = sliderBase.value();

    while (a >= 0.01){
        toReturn = numChars[a % base] + toReturn;
        a = Math.floor(a / base);
    }

    return toReturn
}