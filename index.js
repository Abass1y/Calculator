const tempDisplay = document.querySelector("#temp");
const resultDisplay = document.querySelector("#result");
const historyParent = document.querySelector("ul");

const historyList = [];
const operations = ["+", "-", "/", "*", "%", "(", ")"];
let tempInput = "0";

const calcResults = (saveToHistory) => {
  const lastInput = tempInput[tempInput.length - 1];

  if (operations.includes(lastInput) && lastInput !== ")") {
    return;
  }



  if (saveToHistory) {
    historyList.push(tempInput);
    console.log(historyList);

    historyParent.innerHTML = "";
    historyList.forEach((item) => {
      const li = document.createElement("li");

      li.innerHTML = ` <div class="p-5 pb-0 text-white/50 text-right text-3xl">
    ${item}
                    </div>`;

      historyParent.appendChild(li);
    });
  }

  try {
    const result = eval(tempInput.replace(/x/g, "*"));
    resultDisplay.textContent = result;
  } catch (error) {
    resultDisplay.textContent = "Error";
    console.error("Calculation Error:", error);
  }
};

const _reRender = () => {
  tempDisplay.textContent = tempInput;
  calcResults();
};

_reRender();

const handleClear = () => {
  tempInput = "0";
  resultDisplay.textContent = "0";
  _reRender();
};

const handleButtonPress = (input) => {
  const isOperationPressed = operations.includes(input);
  const isEmptyOutput = resultDisplay.innerHTML === "0" && tempInput === "0";
  const displayText = tempDisplay.innerText;

  if (displayText === "0" && !operations.includes(input)) {
    tempInput = input;
    _reRender();
    return;
  }

  tempInput = displayText + input;
  _reRender();
};

const scrollable = document.querySelector("#scrollable");

function scrollToBottom() {
  scrollable.scrollTop = scrollable.scrollHeight;
}

scrollToBottom();

const observer = new MutationObserver(scrollToBottom);
observer.observe(scrollable, { childList: true, subtree: true });
