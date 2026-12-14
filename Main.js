let r = -1;
let g = -1;
let b = -1;

class rgb {
    constructor() {
        this.r = Math.random() * 255;
        this.g = Math.random() * 255;
        this.b = Math.random() * 255;
    }
    getr() {return this.r;}
    getg() {return this.g;}
    getb() {return this.b;}
    
}
let z = new rgb();
document.documentElement.style.setProperty(background-color, z);
// document.getElementById("rgb red").textContext = this.r;
// document.getElementById("rgb green").textContext = this.g;
// document.getElementById("rgb blue").textContext = this.b;
