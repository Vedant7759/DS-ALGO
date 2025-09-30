// Helper precedence
function precedence(op) {
  if (op === '+' || op === '-') return 1;
  if (op === '*' || op === '/') return 2;
  if (op === '^') return 3;
  return 0;
}

// ================= Infix → Postfix =================
function convertInfixToPostfix() {
  let expr = document.getElementById("exprInput").value;
  let result = "";
  let stack = [];

  for (let ch of expr) {
    if (/[a-zA-Z0-9]/.test(ch)) {
      result += ch;
    } else if (ch === '(') {
      stack.push(ch);
    } else if (ch === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        result += stack.pop();
      }
      stack.pop(); // remove '('
    } else {
      while (
        stack.length &&
        precedence(stack[stack.length - 1]) >= precedence(ch)
      ) {
        result += stack.pop();
      }
      stack.push(ch);
    }
  }

  while (stack.length) result += stack.pop();
  document.getElementById("resultBox").innerText = "Postfix: " + result;
}

// ================= Infix → Prefix =================
function convertInfixToPrefix() {
  let expr = document.getElementById("exprInput").value;

  // Reverse expression
  expr = expr.split("").reverse().join("");
  expr = expr.replace(/\(/g, "temp").replace(/\)/g, "(").replace(/temp/g, ")");

  // Convert reversed infix to postfix
  let postfix = infixToPostfix(expr);

  // Reverse postfix to get prefix
  let prefix = postfix.split("").reverse().join("");
  document.getElementById("resultBox").innerText = "Prefix: " + prefix;

  function infixToPostfix(exp) {
    let result = "";
    let stack = [];
    for (let ch of exp) {
      if (/[a-zA-Z0-9]/.test(ch)) {
        result += ch;
      } else if (ch === '(') {
        stack.push(ch);
      } else if (ch === ')') {
        while (stack.length && stack[stack.length - 1] !== '(') {
          result += stack.pop();
        }
        stack.pop();
      } else {
        while (
          stack.length &&
          precedence(stack[stack.length - 1]) > precedence(ch)
        ) {
          result += stack.pop();
        }
        stack.push(ch);
      }
    }
    while (stack.length) result += stack.pop();
    return result;
  }
}

// ================= Postfix → Infix =================
function convertPostfixToInfix() {
  let expr = document.getElementById("exprInput").value;
  let stack = [];

  for (let ch of expr) {
    if (/[a-zA-Z0-9]/.test(ch)) {
      stack.push(ch);
    } else {
      if (stack.length < 2) {
        document.getElementById("resultBox").innerText =
          "Invalid Postfix Expression";
        return;
      }
      let b = stack.pop(),
        a = stack.pop();
      stack.push("(" + a + ch + b + ")");
    }
  }

  if (stack.length !== 1) {
    document.getElementById("resultBox").innerText =
      "Invalid Postfix Expression";
  } else {
    document.getElementById("resultBox").innerText = "Infix: " + stack[0];
  }
}

// ================= Prefix → Infix =================
function convertPrefixToInfix() {
  let expr = document.getElementById("exprInput").value.split("").reverse();
  let stack = [];

  for (let ch of expr) {
    if (/[a-zA-Z0-9]/.test(ch)) {
      stack.push(ch);
    } else {
      if (stack.length < 2) {
        document.getElementById("resultBox").innerText =
          "Invalid Prefix Expression";
        return;
      }
      let a = stack.pop(),
        b = stack.pop();
      stack.push("(" + a + ch + b + ")");
    }
  }

  if (stack.length !== 1) {
    document.getElementById("resultBox").innerText = "Invalid Prefix Expression";
  } else {
    document.getElementById("resultBox").innerText = "Infix: " + stack[0];
  }
}
