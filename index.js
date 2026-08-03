// //document.getElementById('count-el').innerText = 5
//
// let count = 0;
// console.log(count);
//
//
// let myAge = 48
// console.log(myAge);

// intialize the count as 0
// listen for clicks on the increment button
// increment the count variable when the button is clicked
// change the count-el in the HTML to reflect the new count
let count = 0;
let countEl = document.getElementById('count-el')
let saveEl = document.getElementById("save-el")

function increment() {

    count += 1
    countEl.textContent = count
}

function save() {
    // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
    let countStr = count + " - "
    // 3. Render the variable in the saveEl using innerText
    saveEl.textContent += countStr
    // NB: Make sure to not delete the existing content of the paragraph
    count = 0
    countEl.textContent = 0
}

save()