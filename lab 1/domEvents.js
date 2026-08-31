import { EventEmitter } from "node:events";

function createDomElement() {
    const myemitter = new EventEmitter();

    return {
        addEventListener(event, callback) {
            myemitter.on(event, callback);
        },

        removeEventListener(event, callback) {
            myemitter.off(event, callback);
        },

        dispatchEvent(event) {
            myemitter.emit(event.type, event);
        }
    };
}
 function handleclick(event){
   console.log("data saved");
 }
 button.addEventListener("save",handleclick);
 
const button = createDomElement();

button.addEventListener("click", (event) => {
    console.log("Button clicked");

});

button.dispatchEvent({ type: "click" });
button.dispatchEvent({ type: "save" });

