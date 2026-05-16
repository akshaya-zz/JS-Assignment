let currentUser = null;

document.getElementById("atm-info").innerText = ATM.getInfo();

function returnToWelcome() {
    setTimeout(() => {
        currentUser = null;
        showWelcome();
    }, 3000);
}

function hideAll() {
    document.querySelectorAll(".box").forEach(div => div.classList.add("hide"));
}

function showWelcome() {
    hideAll();
    document.getElementById("welcome-page").classList.remove("hide");
}

function showLogin() {
    hideAll();
    document.getElementById("login-page").classList.remove("hide");
}

function showHome() {
    hideAll();
    document.getElementById("home-page").classList.remove("hide");
}

function showBalance() {
    hideAll();
    document.getElementById("balance-page").classList.remove("hide");
    document.getElementById("bal-amount").innerText = "₹" + currentUser.getBalance();
    document.getElementById("bal-type").innerText = currentUser.getAccountType();
    returnToWelcome();
}

function showWithdraw() {
    hideAll();
    document.getElementById("withdraw-page").classList.remove("hide");
    document.getElementById("wd-back").classList.remove("hide");
    document.getElementById("wd-amount").value = "";
    document.getElementById("wd-msg").innerText = "";
    document.getElementById("wd-form").classList.remove("hide");
}

function showDeposit() {
    hideAll();
    document.getElementById("deposit-page").classList.remove("hide");
    document.getElementById("dep-back").classList.remove("hide");
    document.getElementById("dep-amount").value = "";
    document.getElementById("dep-msg").innerText = "";
    document.getElementById("dep-form").classList.remove("hide");
}

function showChangePin() {
    hideAll();
    document.getElementById("changepin-page").classList.remove("hide");
    document.getElementById("pin-back").classList.remove("hide");
    document.getElementById("old-pin").value = "";
    document.getElementById("new-pin").value = "";
    document.getElementById("pin-msg").innerText = "";
    document.getElementById("pin-form").classList.remove("hide");
}

function validateUser() {
    const accNo = document.getElementById("acc-no").value;
    const pin = document.getElementById("pin-input").value;

    const user = users.find(u => u.validateAccount(accNo) && u.validatePin(pin));

    if (user) {
        currentUser = user;
        document.getElementById("acc-no").value = "";
        document.getElementById("pin-input").value = "";
        document.getElementById("greet-name").innerText = "Welcome, " + currentUser.getName();
        document.getElementById("acc-type").innerText = currentUser.getAccountType();
        showHome();
    } else {
        document.getElementById("acc-no").value = "";
        document.getElementById("pin-input").value = "";
        document.getElementById("err-msg").innerText = "Invalid Account No or PIN";
    }
}

function withdraw() {
    const amount = parseInt(document.getElementById("wd-amount").value);
    const msg = document.getElementById("wd-msg");

    if (!amount || amount <= 0) {
        msg.className = "msg error";
        msg.innerText = "Enter a valid amount.";
        return;
    }

    const result = currentUser.withdraw(amount);
    if (!result.success) {
        msg.className = "msg error";
        msg.innerText = result.reason;
        return;
    }

    const atmResult = atm.dispenseCash(amount);
    if (!atmResult.success) {
        currentUser.deposit(amount);
        msg.className = "msg error";
        msg.innerText = atmResult.reason;
        return;
    }

    document.getElementById("wd-form").classList.add("hide");
    document.getElementById("wd-back").classList.add("hide");
    msg.className = "msg success";
    msg.innerText = "Transaction Successful! Please take your amount of ₹" + amount + ".";
    returnToWelcome();
}

function deposit() {
    const amount = parseInt(document.getElementById("dep-amount").value);
    const msg = document.getElementById("dep-msg");

    if (!amount || amount <= 0) {
        msg.className = "msg error";
        msg.innerText = "Enter a valid amount.";
        return;
    }

    currentUser.deposit(amount);
    atm.receiveCash(amount);
    document.getElementById("dep-form").classList.add("hide");
    document.getElementById("dep-back").classList.add("hide");
    msg.className = "msg success";
    msg.innerText = "Deposit Successful! ₹" + amount + " has been added to your account.";
    returnToWelcome();
}

function changePin() {
    const currentPin = document.getElementById("old-pin").value;
    const newPin = document.getElementById("new-pin").value;
    const msg = document.getElementById("pin-msg");

    if (!currentUser.validatePin(currentPin)) {
        msg.className = "msg error";
        msg.innerText = "Incorrect current PIN.";
        return;
    }
    if (!newPin) {
        msg.className = "msg error";
        msg.innerText = "New PIN cannot be empty.";
        return;
    }

    currentUser.setPin(newPin);
    document.getElementById("pin-form").classList.add("hide");
    document.getElementById("pin-back").classList.add("hide");
    msg.className = "msg success";
    msg.innerText = "PIN changed successfully.";
    returnToWelcome();
}

function logout() {
    currentUser = null;
    showWelcome();
}
