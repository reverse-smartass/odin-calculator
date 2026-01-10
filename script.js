const btnList = ['7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', 'ac', '/', '='];
let value1 = 1;
let value2 = 1;
let operation = "";
let calculating = false;
let changing  = false;

let buttons = document.getElementById("buttonsContainer");
let input = document.getElementById("input");

function addNumber(num) {
    input.value += num;
}

function isAlpha(str) {
    const alphaRegex = /^[a-z]+$/;
    return alphaRegex.test(str);
}

function setOperation(op) {
    operation = op;
    console.log(op);
}

const sleep = (mili) => {
    return new Promise(resolve => setTimeout(resolve, mili));
};

async function operate() {
    if (!calculating) {
        value1 = parseFloat(input.value);
        calculating = true;
    } else {
        let b = parseFloat(input.value);
        
        switch (operation) {
            case '+':
                value1 += b;
                input.value = value1;
                break;
            case '-':
                value1 -= b;
                input.value = value1;
                break;
            case '*':
                value1 *= b;
                input.value = value1;
                break;
            case '/':
                if (b !== 0) {
                    value1 /= b;
                    input.value = value1;
                }else{
                    input.value = "Division by 0, resetting";
                    await sleep(1000);
                    document.getElementById('ac').click();
                }
                break;
            default:
                break;
        }
    }
}

function makeButtons() {

    let n = 0;

    for (let i = 0; i < Math.ceil(btnList.length / 4); i++) {
        let row = document.createElement("div");
        row.classList.add("row");

        for (let j = 0; j < 4; j++) {
            let button = document.createElement("div");
            button.id = btnList[n];
            button.classList.add("button");
            button.innerText = btnList[n];
            row.append(button);

            let num = parseInt(btnList[n]);

            if (Number.isInteger(num)) {
                button.addEventListener("click", () => {
                    if(changing){
                        input.value = '';
                        changing = false;
                    }
                    addNumber(num);
                });
            } else if (isAlpha(btnList[n])) {
                button.addEventListener("click", () => {
                    input.value = '';
                    value1 = 1;
                    value2 = 1;
                    operation = "";
                    calculating = false;
                });
            } else {
                button.addEventListener("click", () => {
                    operate();
                    if(button.id === '='){
                        calculating = false;
                    }else{
                        setOperation(button.id);
                        
                    }
                    changing = true;
                });
            }
            n += 1;
        }

        buttons.append(row);

    }

}

makeButtons();