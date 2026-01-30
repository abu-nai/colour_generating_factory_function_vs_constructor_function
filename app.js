// two functions

// function hex(r, g, b) {
//     return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
// }

// function rgb(r, g, b) {
//     return `rbg(${r}, ${g}, ${b})`
// }



// factory functions create objects and return them.
// our factory function will contain methods to return the different formats in which colours can be written (rgb, hex, etc.)
// r, g, b values will be stored as values/properties on the object.

// function makeColor(r, g, b) {
//     const color = {};
//     color.r = r;
//     color.g = g;
//     color.b = b;
//     // adding methods. by storing these methods on an object and that object also contains r, g, and b properties, we can access them in these functions without specifying r, g, and b as parameters again.
//     // keyword 'this' in this context will refer to the objects created when makeColor() is called
//     color.rgb = function() {
//         const {r, g, b} = this; // destructure rgb from the object so that we don't have to refer to this so many times as shown below
//         // return `rbg(${this.r}, ${this.g}, ${this.b})`
//         return  `rgb(${r}, ${g}, ${b})`;
//     }
//     color.hex = function() {
//         const {r, g, b} = this;
//         return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
//     }
//     return color;
// }



// // constructor functions/patterns

// function Color(r, g, b) {
//     this.r = r;
//     this.g = g;
//     this.b = b;

//     // in this context, 'this' refers to the Window. in the scope of this function, which is not inside any other object, 'this' will refer to the global scope (the nearest object), which is the Window object.
//     console.log(this);
// }

// // after making the constructor function for Color(), we can define methods on the PROTOTYPES. this allows us to call methods on each new object, but saves us the cost of having to add individual methods to each new object created (as is done with factory functions)
// Color.prototype.rgb = function() {
//     const {r, g, b} = this;
//     return  `rgb(${r}, ${g}, ${b})`;
// };

// Color.prototype.hex = function() {
//     const {r, g, b} = this;
//     return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);    
// };

// Color.prototype.rgba = function(a = 1.0) {
//     const {r, g, b} = this;
//     return `rgba(${r}, ${g}, ${b}, ${a})`;
// }

// // the 'new' operator:
// // will create a blank, plain JS object; 
// // links (sets the constructor property of) this object to another object; 
// // passes the newly created object from first step as the 'this' context; 
// // returns 'this' if the function doesn't return its own object
// const color1 = new Color(255, 40, 100);
// const color2 = new Color(175, 164, 154);

// // the call color1.hex === color2.hex will return TRUE because .hex is defined on the prototype and is equivalent on both

// CLASS SYNTAX

class Color {
    constructor(r, g, b, name) {
        // 'this; will automatically refer to a new object. follows the same steps as the constructor function.
        this.r = r;
        this.g = g;
        this.b = b;
        this.name = name;
    }
    // create a method that is now on every Color, but not every instance
    innerRGB() {
        const {r, g, b} = this;
        return `${r}, ${g}, ${b}`;
    }
    rgb() {
    // we can call the innerRGB method within the class
        return `rgb(${this.innerRGB()})`;
    }
    rgba(a = 1.0) {
        return `rgba(${this.innerRGB()}, ${a})`
    }
    hex() {
        const {r, g, b} = this;
        return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);  
    }
}
const tomato = new Color(255, 67, 89, 'tomato');

const white = new Color(255, 255, 255, 'white');

// the comparison of the method references will return true
// ex: tomato.hex === white.hex returns TRUE bc the methods are on the prototype

