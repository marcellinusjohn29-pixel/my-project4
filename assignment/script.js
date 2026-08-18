/* =====================================================
   OPay STYLE SCHOOL PROJECT
   Vanilla JavaScript
===================================================== */


/* =====================================================
   STORAGE
===================================================== */

const STORAGE_KEY = "opaySchoolDemoUser";

let user = JSON.parse(
    localStorage.getItem(STORAGE_KEY)
) || null;


/* =====================================================
   ELEMENTS
===================================================== */

const loadingScreen =
    document.getElementById("loadingScreen");

const authScreen =
    document.getElementById("authScreen");

const app =
    document.getElementById("app");

const loginForm =
    document.getElementById("loginForm");

const registerForm =
    document.getElementById("registerForm");

const switchAuthBtn =
    document.getElementById("switchAuthBtn");

const switchText =
    document.getElementById("switchText");

const authTitle =
    document.getElementById("authTitle");

const authSubtitle =
    document.getElementById("authSubtitle");

const modalOverlay =
    document.getElementById("modalOverlay");

const modalContent =
    document.getElementById("modalContent");

const closeModal =
    document.getElementById("closeModal");

const toast =
    document.getElementById("toast");


/* =====================================================
   INITIALIZATION
===================================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        loadingScreen.classList.add("hidden");

        if (user) {
            showApp();
        } else {
            showAuth();
        }

    }, 900);

});


/* =====================================================
   AUTH
===================================================== */

let registerMode = false;

switchAuthBtn.addEventListener("click", () => {

    registerMode = !registerMode;

    if (registerMode) {

        loginForm.classList.add("hidden");
        registerForm.classList.remove("hidden");

        authTitle.textContent = "Create Account";

        authSubtitle.textContent =
            "Register your demo banking account";

        switchText.textContent =
            "Already have an account?";

        switchAuthBtn.textContent =
            "Login";

    } else {

        registerForm.classList.add("hidden");
        loginForm.classList.remove("hidden");

        authTitle.textContent = "Welcome Back";

        authSubtitle.textContent =
            "Login to your demo account";

        switchText.textContent =
            "Don't have an account?";

        switchAuthBtn.textContent =
            "Register";

    }

});


/* =====================================================
   REGISTER
===================================================== */

registerForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const firstName =
        document.getElementById("firstName").value.trim();

    const lastName =
        document.getElementById("lastName").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const phone =
        document.getElementById("registerPhone").value.trim();

    const state =
        document.getElementById("state").value;

    const country =
        document.getElementById("country").value;

    const password =
        document.getElementById("registerPassword").value;

    const pin =
        document.getElementById("transactionPin").value;


    if (
        !firstName ||
        !lastName ||
        !email ||
        !phone ||
        !state ||
        !country ||
        !password ||
        !pin
    ) {

        showToast("Please fill all fields.");

        return;
    }


    if (!/^\d{11}$/.test(phone)) {

        showToast(
            "Phone number must contain 11 digits."
        );

        return;
    }


    if (!/^\d{4}$/.test(pin)) {

        showToast(
            "Transaction PIN must contain 4 digits."
        );

        return;
    }


    const newUser = {

        firstName,
        lastName,
        email,
        phone,
        state,
        country,
        password,
        pin,

        accountNumber:
            generateAccountNumber(),

        balance: 5000,

        savings: 0,

        rewardPoints: 100,

        referralCode:
            "LINO" +
            Math.floor(
                1000 + Math.random() * 9000
            ),

        transactions: [],

        notifications: 3,

        sales: 0

    };


    user = newUser;

    saveUser();


    showToast(
        "Account created successfully!"
    );


    setTimeout(() => {

        showApp();

    }, 800);

});


/* =====================================================
   LOGIN
===================================================== */

loginForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const phone =
        document.getElementById("loginPhone").value.trim();

    const password =
        document.getElementById("loginPassword").value;


    if (!user) {

        showToast(
            "No account found. Please register first."
        );

        return;
    }


    if (
        phone === user.phone &&
        password === user.password
    ) {

        showToast("Login successful.");

        setTimeout(() => {

            showApp();

        }, 500);

    } else {

        showToast(
            "Incorrect phone number or password."
        );

    }

});


/* =====================================================
   SHOW AUTH
===================================================== */

function showAuth() {

    authScreen.classList.remove("hidden");

    app.classList.add("hidden");

}


/* =====================================================
   SHOW APP
===================================================== */

function showApp() {

    authScreen.classList.add("hidden");

    app.classList.remove("hidden");

    updateUI();

    showPage("homePage");

}


/* =====================================================
   GENERATE ACCOUNT NUMBER
===================================================== */

function generateAccountNumber() {

    return String(
        Math.floor(
            1000000000 +
            Math.random() * 9000000000
        )
    );

}


/* =====================================================
   SAVE USER
===================================================== */

function saveUser() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(user)
    );

}


/* =====================================================
   UPDATE UI
===================================================== */

function updateUI() {

    if (!user) return;


    const fullName =
        `${user.firstName} ${user.lastName}`;


    document.getElementById("userName")
        .textContent =
        user.firstName.toUpperCase();


    document.getElementById("profileName")
        .textContent =
        fullName;


    document.getElementById("profilePhone")
        .textContent =
        user.phone;


    document.getElementById("accountNumber")
        .textContent =
        user.accountNumber;


    const initial =
        user.firstName
            .charAt(0)
            .toUpperCase();


    document.getElementById("userAvatar")
        .textContent = initial;


    document.getElementById("profileAvatar")
        .textContent = initial;


    document.getElementById("balanceAmount")
        .textContent =
        formatMoney(user.balance);


    document.getElementById("salesAmount")
        .textContent =
        formatMoney(user.sales);


    document.getElementById("savingsAmount")
        .textContent =
        formatMoney(user.savings);


    document.getElementById("rewardPoints")
        .textContent =
        user.rewardPoints;


    document.getElementById("notificationCount")
        .textContent =
        user.notifications;


    renderTransactions();

}


/* =====================================================
   MONEY FORMAT
===================================================== */

function formatMoney(amount) {

    return "₦" +
        Number(amount).toLocaleString(
            "en-NG",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );

}


/* =====================================================
   PAGE NAVIGATION
===================================================== */

document.querySelectorAll(".nav-item")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const page =
                    button.dataset.page;

                showPage(page);

            }
        );

    });


function showPage(pageId) {

    document
        .querySelectorAll(".page")
        .forEach(page => {

            page.classList.remove("active");

        });


    const selectedPage =
        document.getElementById(pageId);

    if (selectedPage) {

        selectedPage.classList.add("active");

    }


    document
        .querySelectorAll(".nav-item")
        .forEach(item => {

            item.classList.remove("active");

            if (
                item.dataset.page === pageId
            ) {

                item.classList.add("active");

            }

        });

}


/* =====================================================
   BALANCE VISIBILITY
===================================================== */

let balanceVisible = true;

document.getElementById("toggleBalance")
    .addEventListener("click", () => {

        balanceVisible =
            !balanceVisible;


        document.getElementById("balanceAmount")
            .textContent =
            balanceVisible
                ? formatMoney(user.balance)
                : "₦****";


        document.getElementById("toggleBalance")
            .textContent =
            balanceVisible
                ? "👁️"
                : "🙈";

    });


/* =====================================================
   ADD MONEY
===================================================== */

document.getElementById("addMoneyBtn")
    .addEventListener("click", () => {

        openAddMoneyModal();

    });


function openAddMoneyModal() {

    openModal(`

        <h2>Add Money</h2>

        <p>
            Add demo money to your wallet.
        </p>

        <form id="addMoneyForm"
              class="modal-form">

            <div class="input-group">

                <label>Amount</label>

                <input
                    id="addAmount"
                    type="number"
                    min="100"
                    placeholder="Enter amount"
                    required
                >

            </div>

            <button class="primary-btn"
                    type="submit">

                Add Money

            </button>

        </form>

    `);


    document
        .getElementById("addMoneyForm")
        .addEventListener(
            "submit",
            addMoney
        );

}


function addMoney(event) {

    event.preventDefault();


    const amount =
        Number(
            document.getElementById("addAmount").value
        );


    if (amount <= 0) {

        showToast("Enter a valid amount.");

        return;

    }


    user.balance += amount;

    addTransaction(
        "Money Added",
        amount,
        "credit",
        "Wallet funding"
    );


    saveUser();

    updateUI();

    closeModalWindow();

    showToast(
        `${formatMoney(amount)} added successfully.`
    );

}


/* =====================================================
   QUICK ACTIONS
===================================================== */

document
    .querySelectorAll("[data-action]")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const action =
                    button.dataset.action;

                if (action === "opay") {
                    openTransferModal("OPay");
                }

                if (action === "bank") {
                    openTransferModal("Bank");
                }

                if (action === "withdraw") {
                    openWithdrawModal();
                }

            }
        );

    });


/* =====================================================
   TRANSFER
===================================================== */

function openTransferModal(type) {

    openModal(`

        <h2>Transfer to ${type}</h2>

        <p>
            This is a simulated ${type}
            transfer for your school project.
        </p>

        <form id="transferForm"
              class="modal-form">

            <div class="input-group">

                <label>
                    ${type} Account / Phone
                </label>

                <input
                    id="recipient"
                    type="text"
                    placeholder="Enter recipient"
                    required
                >

            </div>


            <div class="input-group">

                <label>Amount</label>

                <input
                    id="transferAmount"
                    type="number"
                    min="100"
                    placeholder="Enter amount"
                    required
                >

            </div>


            <div class="input-group">

                <label>Transaction PIN</label>

                <input
                    id="transferPin"
                    type="password"
                    maxlength="4"
                    inputmode="numeric"
                    placeholder="••••"
                    required
                >

            </div>


            <button class="primary-btn">
                Send Money
            </button>

        </form>

    `);


    document
        .getElementById("transferForm")
        .addEventListener(
            "submit",
            event => {

                event.preventDefault();

                const recipient =
                    document
                        .getElementById("recipient")
                        .value
                        .trim();

                const amount =
                    Number(
                        document
                            .getElementById(
                                "transferAmount"
                            )
                            .value
                    );

                const pin =
                    document
                        .getElementById("transferPin")
                        .value;


                processTransfer(
                    type,
                    recipient,
                    amount,
                    pin
                );

            }
        );

}


function processTransfer(
    type,
    recipient,
    amount,
    pin
) {

    if (pin !== user.pin) {

        showToast(
            "Incorrect transaction PIN."
        );

        return;

    }


    if (amount <= 0) {

        showToast(
            "Enter a valid amount."
        );

        return;

    }


    if (amount > user.balance) {

        showToast(
            "Insufficient demo balance."
        );

        return;

    }


    user.balance -= amount;


    addTransaction(
        `Transfer to ${type}`,
        amount,
        "debit",
        `Recipient: ${recipient}`
    );


    user.rewardPoints += 5;

    saveUser();

    updateUI();

    closeModalWindow();


    showToast(
        `${formatMoney(amount)} sent successfully.`
    );

}


/* =====================================================
   WITHDRAW
===================================================== */

function openWithdrawModal() {

    openModal(`

        <h2>Withdraw Money</h2>

        <p>
            Simulated cash withdrawal.
        </p>

        <form id="withdrawForm"
              class="modal-form">

            <div class="input-group">

                <label>Amount</label>

                <input
                    id="withdrawAmount"
                    type="number"
                    min="100"
                    required
                >

            </div>


            <div class="input-group">

                <label>Transaction PIN</label>

                <input
                    id="withdrawPin"
                    type="password"
                    maxlength="4"
                    required
                >

            </div>


            <button class="primary-btn">
                Withdraw
            </button>

        </form>

    `);


    document
        .getElementById("withdrawForm")
        .addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const amount =
                    Number(
                        document
                            .getElementById(
                                "withdrawAmount"
                            )
                            .value
                    );


                const pin =
                    document
                        .getElementById(
                            "withdrawPin"
                        )
                        .value;


                if (pin !== user.pin) {

                    showToast(
                        "Incorrect PIN."
                    );

                    return;

                }


                if (
                    amount <= 0 ||
                    amount > user.balance
                ) {

                    showToast(
                        "Invalid amount or insufficient balance."
                    );

                    return;

                }


                user.balance -= amount;


                addTransaction(
                    "Cash Withdrawal",
                    amount,
                    "debit",
                    "Demo withdrawal"
                );


                saveUser();

                updateUI();

                closeModalWindow();


                showToast(
                    `${formatMoney(amount)} withdrawn.`
                );

            }
        );

}


/* =====================================================
   SERVICES
===================================================== */

document
    .querySelectorAll("[data-service]")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const service =
                    button.dataset.service;

                openService(service);

            }
        );

    });


function openService(service) {

    switch (service) {

        case "airtime":
            openAirtime();
            break;

        case "data":
            openData();
            break;

        case "tv":
            openTV();
            break;

        case "betting":
            openBetting();
            break;

        case "safebox":
            openSafeBox();
            break;

        case "loan":
            openLoan();
            break;

        case "invitation":
            openInvitation();
            break;

        case "more":
            openMore();
            break;

        default:
            showToast(
                "This feature is coming soon."
            );

    }

}


/* =====================================================
   AIRTIME
===================================================== */

function openAirtime() {

    openModal(`

        <h2>Buy Airtime</h2>

        <p>
            Simulated airtime purchase.
        </p>

        <form id="airtimeForm"
              class="modal-form">

            <div class="input-group">

                <label>Phone Number</label>

                <input
                    id="airtimePhone"
                    type="tel"
                    maxlength="11"
                    required
                >

            </div>


            <div class="input-group">

                <label>Network</label>

                <select id="airtimeNetwork">

                    <option>MTN</option>
                    <option>Airtel</option>
                    <option>Glo</option>
                    <option>9mobile</option>

                </select>

            </div>


            <div class="input-group">

                <label>Amount</label>

                <input
                    id="airtimeAmount"
                    type="number"
                    min="50"
                    required
                >

            </div>


            <button class="primary-btn">
                Buy Airtime
            </button>

        </form>

    `);


    document
        .getElementById("airtimeForm")
        .addEventListener(
            "submit",
            event => {

                event.preventDefault();

                const phone =
                    document
                        .getElementById(
                            "airtimePhone"
                        )
                        .value;

                const network =
                    document
                        .getElementById(
                            "airtimeNetwork"
                        )
                        .value;

                const amount =
                    Number(
                        document
                            .getElementById(
                                "airtimeAmount"
                            )
                            .value
                    );


                makeServicePayment(
                    `Airtime - ${network}`,
                    amount,
                    `Phone: ${phone}`
                );

            }
        );

}


/* =====================================================
   DATA
===================================================== */

function openData() {

    openModal(`

        <h2>Buy Data</h2>

        <p>
            Select a demo data bundle.
        </p>

        <form id="dataForm"
              class="modal-form">

            <div class="input-group">

                <label>Phone Number</label>

                <input
                    id="dataPhone"
                    type="tel"
                    maxlength="11"
                    required
                >

            </div>


            <div class="input-group">

                <label>Network</label>

                <select id="dataNetwork">

                    <option>MTN</option>
                    <option>Airtel</option>
                    <option>Glo</option>
                    <option>9mobile</option>

                </select>

            </div>


            <div class="input-group">

                <label>Bundle</label>

                <select id="dataAmount">

                    <option value="500">
                        1GB - ₦500
                    </option>

                    <option value="1000">
                        3GB - ₦1,000
                    </option>

                    <option value="1500">
                        5GB - ₦1,500
                    </option>

                    <option value="2500">
                        10GB - ₦2,500
                    </option>

                </select>

            </div>


            <button class="primary-btn">
                Buy Data
            </button>

        </form>

    `);


    document
        .getElementById("dataForm")
        .addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const phone =
                    document
                        .getElementById(
                            "dataPhone"
                        )
                        .value;

                const network =
                    document
                        .getElementById(
                            "dataNetwork"
                        )
                        .value;

                const amount =
                    Number(
                        document
                            .getElementById(
                                "dataAmount"
                            )
                            .value
                    );


                makeServicePayment(
                    `Data - ${network}`,
                    amount,
                    `Phone: ${phone}`
                );

            }
        );

}


/* =====================================================
   TV
===================================================== */

function openTV() {

    openModal(`

        <h2>TV Subscription</h2>

        <p>Choose your demo TV subscription.</p>

        <form id="tvForm"
              class="modal-form">

            <div class="input-group">

                <label>Provider</label>

                <select id="tvProvider">

                    <option>DSTV</option>
                    <option>GOtv</option>
                    <option>Startimes</option>

                </select>

            </div>


            <div class="input-group">

                <label>Smart Card Number</label>

                <input
                    id="smartCard"
                    required
                >

            </div>


            <div class="input-group">

                <label>Plan</label>

                <select id="tvAmount">

                    <option value="2000">
                        Basic - ₦2,000
                    </option>

                    <option value="5000">
                        Standard - ₦5,000
                    </option>

                    <option value="10000">
                        Premium - ₦10,000
                    </option>

                </select>

            </div>


            <button class="primary-btn">
                Pay Subscription
            </button>

        </form>

    `);


    document
        .getElementById("tvForm")
        .addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const provider =
                    document
                        .getElementById(
                            "tvProvider"
                        )
                        .value;

                const card =
                    document
                        .getElementById(
                            "smartCard"
                        )
                        .value;

                const amount =
                    Number(
                        document
                            .getElementById(
                                "tvAmount"
                            )
                            .value
                    );


                makeServicePayment(
                    `${provider} Subscription`,
                    amount,
                    `Card: ${card}`
                );

            }
        );

}


/* =====================================================
   BETTING
===================================================== */

function openBetting() {

    openModal(`

        <h2>Betting</h2>

        <p>
            Demo betting wallet funding.
        </p>

        <form id="betForm"
              class="modal-form">

            <div class="input-group">

                <label>Platform</label>

                <select id="betPlatform">

                    <option>SportyBet</option>
                    <option>Bet9ja</option>
                    <option>1xBet</option>

                </select>

            </div>


            <div class="input-group">

                <label>User ID</label>

                <input
                    id="betId"
                    required
                >

            </div>


            <div class="input-group">

                <label>Amount</label>

                <input
                    id="betAmount"
                    type="number"
                    min="100"
                    required
                >

            </div>


            <button class="primary-btn">
                Fund Betting Wallet
            </button>

        </form>

    `);


    document
        .getElementById("betForm")
        .addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const platform =
                    document
                        .getElementById(
                            "betPlatform"
                        )
                        .value;

                const id =
                    document
                        .getElementById(
                            "betId"
                        )
                        .value;

                const amount =
                    Number(
                        document
                            .getElementById(
                                "betAmount"
                            )
                            .value
                    );


                makeServicePayment(
                    `Betting - ${platform}`,
                    amount,
                    `User ID: ${id}`
                );

            }
        );

}


/* =====================================================
   SERVICE PAYMENT
===================================================== */

function makeServicePayment(
    title,
    amount,
    details
) {

    if (
        !amount ||
        amount <= 0
    ) {

        showToast(
            "Enter a valid amount."
        );

        return;

    }


    if (amount > user.balance) {

        showToast(
            "Insufficient demo balance."
        );

        return;

    }


    user.balance -= amount;

    user.sales += amount;

    user.rewardPoints += 3;


    addTransaction(
        title,
        amount,
        "debit",
        details
    );


    saveUser();

    updateUI();

    closeModalWindow();


    showToast(
        `${title} successful.`
    );

}


/* =====================================================
   SAFEBOX
===================================================== */

function openSafeBox() {

    openModal(`

        <h2>SafeBox</h2>

        <p>
            Move money from your wallet into
            your simulated savings.
        </p>

        <div class="amount-preview">

            Current savings

            <strong>
                ${formatMoney(user.savings)}
            </strong>

        </div>


        <form id="saveMoneyForm"
              class="modal-form">

            <div class="input-group">

                <label>Amount to Save</label>

                <input
                    id="saveAmount"
                    type="number"
                    min="100"
                    required
                >

            </div>


            <button class="primary-btn">
                Save Money
            </button>

        </form>

    `);


    document
        .getElementById("saveMoneyForm")
        .addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const amount =
                    Number(
                        document
                            .getElementById(
                                "saveAmount"
                            )
                            .value
                    );


                if (
                    amount <= 0 ||
                    amount > user.balance
                ) {

                    showToast(
                        "Invalid amount or insufficient balance."
                    );

                    return;

                }


                user.balance -= amount;

                user.savings += amount;


                addTransaction(
                    "SafeBox Saving",
                    amount,
                    "debit",
                    "Money moved to savings"
                );


                saveUser();

                updateUI();

                closeModalWindow();


                showToast(
                    `${formatMoney(amount)} saved.`
                );

            }
        );

}


/* =====================================================
   SAVE BUTTONS
===================================================== */

document
    .getElementById("saveBtn")
    .addEventListener(
        "click",
        openSafeBox
    );


document
    .getElementById("saveBtn2")
    .addEventListener(
        "click",
        openSafeBox
    );


/* =====================================================
   LOAN
===================================================== */

function openLoan() {

    openModal(`

        <h2>Demo Loan</h2>

        <p>
            This is only a school-project loan simulator.
        </p>

        <div class="amount-preview">

            Maximum demo loan

            <strong>
                ₦50,000
            </strong>

        </div>


        <form id="loanForm"
              class="modal-form">

            <div class="input-group">

                <label>Loan Amount</label>

                <input
                    id="loanAmount"
                    type="number"
                    min="1000"
                    max="50000"
                    required
                >

            </div>


            <button class="primary-btn">
                Request Demo Loan
            </button>

        </form>

    `);


    document
        .getElementById("loanForm")
        .addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const amount =
                    Number(
                        document
                            .getElementById(
                                "loanAmount"
                            )
                            .value
                    );


                if (
                    amount < 1000 ||
                    amount > 50000
                ) {

                    showToast(
                        "Loan must be between ₦1,000 and ₦50,000."
                    );

                    return;

                }


                user.balance += amount;


                addTransaction(
                    "Demo Loan",
                    amount,
                    "credit",
                    "School project loan"
                );


                saveUser();

                updateUI();

                closeModalWindow();


                showToast(
                    "Demo loan approved."
                );

            }
        );

}


/* =====================================================
   INVITATION
===================================================== */

function openInvitation() {

    openModal(`

        <h2>Invite Friends</h2>

        <p>
            Share your demo referral code.
        </p>

        <div class="amount-preview">

            Referral Code

            <strong>
                ${user.referralCode}
            </strong>

        </div>


        <button
            class="primary-btn"
            id="modalCopyReferral">

            Copy Referral Code

        </button>

    `);


    document
        .getElementById(
            "modalCopyReferral"
        )
        .addEventListener(
            "click",
            () => {

                copyText(
                    user.referralCode
                );

            }
        );

}


/* =====================================================
   MORE
===================================================== */

function openMore() {

    openModal(`

        <h2>More Services</h2>

        <div class="finance-grid">

            <button onclick="showToast('Electricity demo coming soon.')">
                ⚡
                <b>Electricity</b>
            </button>

            <button onclick="showToast('Education demo coming soon.')">
                🎓
                <b>Education</b>
            </button>

            <button onclick="showToast('Internet demo coming soon.')">
                🌐
                <b>Internet</b>
            </button>

            <button onclick="showToast('Bills demo coming soon.')">
                🧾
                <b>Bills</b>
            </button>

        </div>

    `);

}


/* =====================================================
   TRANSACTIONS
===================================================== */

function addTransaction(
    title,
    amount,
    type,
    details
) {

    const transaction = {

        id:
            "TX" +
            Date.now() +
            Math.floor(
                Math.random() * 1000
            ),

        title,

        amount,

        type,

        details,

        date:
            new Date().toLocaleString(
                "en-NG"
            )

    };


    user.transactions.unshift(
        transaction
    );


    // Keep last 50 transactions
    user.transactions =
        user.transactions.slice(0,50);

}


function renderTransactions() {

    const list =
        document.getElementById(
            "transactionList"
        );


    if (
        !user ||
        !user.transactions.length
    ) {

        list.innerHTML = `

            <div class="empty-state">

                <div style="font-size:50px">
                    🧾
                </div>

                <h3>No transactions yet</h3>

                <p>
                    Your demo transactions will appear here.
                </p>

            </div>

        `;

        return;

    }


    list.innerHTML =
        user.transactions
            .map(transaction => {

                const sign =
                    transaction.type === "credit"
                        ? "+"
                        : "-";


                return `

                    <div class="transaction-item">

                        <div class="transaction-icon">
                            ${transaction.type === "credit"
                                ? "↓"
                                : "↑"}
                        </div>


                        <div class="transaction-info">

                            <h3>
                                ${escapeHTML(
                                    transaction.title
                                )}
                            </h3>

                            <small>
                                ${escapeHTML(
                                    transaction.details
                                )}
                            </small>

                            <small>
                                ${escapeHTML(
                                    transaction.date
                                )}
                            </small>

                        </div>


                        <div
                            class="
                                transaction-amount
                                ${transaction.type}
                            "
                        >

                            ${sign}
                            ${formatMoney(
                                transaction.amount
                            )}

                        </div>

                    </div>

                `;

            })
            .join("");

}


/* =====================================================
   HISTORY
===================================================== */

document
    .getElementById(
        "historyFromBalance"
    )
    .addEventListener(
        "click",
        () => {

            showPage("historyPage");

        }
    );


document
    .getElementById(
        "historyBack"
    )
    .addEventListener(
        "click",
        () => {

            showPage("homePage");

        }
    );


/* =====================================================
   REWARDS
===================================================== */

window.claimReward = function() {

    user.rewardPoints += 10;

    user.notifications += 1;

    saveUser();

    updateUI();

    showToast(
        "You earned 10 reward points!"
    );

};


document
    .getElementById("copyReferral")
    .addEventListener(
        "click",
        () => {

            copyText(
                user.referralCode
            );

        }
    );


/* =====================================================
   COPY
===================================================== */

function copyText(text) {

    navigator.clipboard
        .writeText(text)
        .then(() => {

            showToast(
                "Copied successfully."
            );

        })
        .catch(() => {

            showToast(
                "Unable to copy."
            );

        });

}


/* =====================================================
   CARDS
===================================================== */

document
    .getElementById("createCardBtn")
    .addEventListener(
        "click",
        () => {

            showToast(
                "Demo virtual card created."
            );

        }
    );


/* =====================================================
   PROFILE
===================================================== */

document
    .getElementById("profileBtn")
    .addEventListener(
        "click",
        () => {

            openModal(`

                <h2>Personal Information</h2>

                <div class="amount-preview">

                    <strong>
                        ${user.firstName}
                        ${user.lastName}
                    </strong>

                    <p>
                        Phone: ${user.phone}
                    </p>

                    <p>
                        Email: ${user.email}
                    </p>

                    <p>
                        State: ${user.state}
                    </p>

                    <p>
                        Country: ${user.country}
                    </p>

                    <p>
                        Account Number:
                        ${user.accountNumber}
                    </p>

                </div>

            `);

        }
    );


/* =====================================================
   DARK MODE
===================================================== */

document
    .getElementById("darkModeBtn")
    .addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "dark"
            );


            const dark =
                document.body.classList.contains(
                    "dark"
                );


            localStorage.setItem(
                "opayDarkMode",
                dark
            );


            showToast(
                dark
                    ? "Dark mode enabled."
                    : "Light mode enabled."
            );

        }
    );


if (
    localStorage.getItem(
        "opayDarkMode"
    ) === "true"
) {

    document.body.classList.add("dark");

}


/* =====================================================
   SECURITY
===================================================== */

document
    .getElementById("securityBtn")
    .addEventListener(
        "click",
        () => {

            openModal(`

                <h2>Security</h2>

                <p>
                    Your transaction PIN protects
                    demo transactions.
                </p>

                <div class="amount-preview">

                    🔐

                    <strong>
                        PIN Protected
                    </strong>

                </div>

                <button
                    class="primary-btn"
                    id="changePinBtn">

                    Change Transaction PIN

                </button>

            `);


            document
                .getElementById(
                    "changePinBtn"
                )
                .addEventListener(
                    "click",
                    changePIN
                );

        }
    );


function changePIN() {

    openModal(`

        <h2>Change PIN</h2>

        <form id="pinForm"
              class="modal-form">

            <div class="input-group">

                <label>Current PIN</label>

                <input
                    id="currentPin"
                    type="password"
                    maxlength="4"
                    required
                >

            </div>


            <div class="input-group">

                <label>New PIN</label>

                <input
                    id="newPin"
                    type="password"
                    maxlength="4"
                    required
                >

            </div>


            <button class="primary-btn">
                Update PIN
            </button>

        </form>

    `);


    document
        .getElementById("pinForm")
        .addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const current =
                    document
                        .getElementById(
                            "currentPin"
                        )
                        .value;

                const newPin =
                    document
                        .getElementById(
                            "newPin"
                        )
                        .value;


                if (current !== user.pin) {

                    showToast(
                        "Current PIN is incorrect."
                    );

                    return;

                }


                if (!/^\d{4}$/.test(newPin)) {

                    showToast(
                        "New PIN must contain 4 digits."
                    );

                    return;

                }


                user.pin = newPin;

                saveUser();

                closeModalWindow();

                showToast(
                    "PIN changed successfully."
                );

            }
        );

}


/* =====================================================
   ABOUT
===================================================== */

document
    .getElementById("aboutBtn")
    .addEventListener(
        "click",
        () => {

            openModal(`

                <h2>About This Project</h2>

                <p>
                    This is an OPay-inspired banking
                    interface created as a school
                    project using:
                </p>

                <div class="amount-preview">

                    <strong>
                        HTML + CSS + JavaScript
                    </strong>

                </div>

                <p>
                    All balances, transfers,
                    purchases and transactions
                    are simulated locally in your browser.
                </p>

            `);

        }
    );


/* =====================================================
   HELP
===================================================== */

document
    .getElementById("helpBtn")
    .addEventListener(
        "click",
        () => {

            openModal(`

                <h2>Help Center</h2>

                <p>
                    Welcome to the school-project
                    demo help center.
                </p>

                <div class="reward-item">

                    <span>💳</span>

                    <div>
                        <h3>How do I add money?</h3>
                        <p>
                            Tap Add Money on the Home page.
                        </p>
                    </div>

                </div>

                <div class="reward-item">

                    <span>💸</span>

                    <div>
                        <h3>How do I transfer?</h3>
                        <p>
                            Choose To OPay or To Bank.
                        </p>
                    </div>

                </div>

                <div class="reward-item">

                    <span>🔐</span>

                    <div>
                        <h3>What is my PIN?</h3>
                        <p>
                            Use the 4-digit PIN you created
                            during registration.
                        </p>
                    </div>

                </div>

            `);

        }
    );


/* =====================================================
   SCAN
===================================================== */

document
    .getElementById("scanBtn")
    .addEventListener(
        "click",
        () => {

            openModal(`

                <h2>Scan QR</h2>

                <p>
                    QR scanning is simulated
                    for this school project.
                </p>

                <div
                    style="
                        width:180px;
                        height:180px;
                        margin:20px auto;
                        display:flex;
                        align-items:center;
                        justify-content:center;
                        background:
                            repeating-linear-gradient(
                                45deg,
                                #111 0 8px,
                                white 8px 16px
                            );
                        border:10px solid white;
                        box-shadow:
                            0 0 0 1px #ddd;
                    "
                >

                    <div
                        style="
                            background:white;
                            padding:10px;
                            font-weight:900;
                        "
                    >
                        DEMO
                    </div>

                </div>

                <button
                    class="primary-btn"
                    onclick="showToast('QR scan completed.')">

                    Simulate Scan

                </button>

            `);

        }
    );


/* =====================================================
   NOTIFICATIONS
===================================================== */

document
    .getElementById("notificationBtn")
    .addEventListener(
        "click",
        () => {

            openModal(`

                <h2>Notifications</h2>

                <div class="reward-item">

                    <span>🎉</span>

                    <div>
                        <h3>Welcome!</h3>
                        <p>
                            Your demo account is ready.
                        </p>
                    </div>

                </div>


                <div class="reward-item">

                    <span>🔐</span>

                    <div>
                        <h3>Security</h3>
                        <p>
                            Never share your transaction PIN.
                        </p>
                    </div>

                </div>


                <div class="reward-item">

                    <span>💚</span>

                    <div>
                        <h3>School Project</h3>
                        <p>
                            All transactions are simulated.
                        </p>
                    </div>

                </div>

            `);


            user.notifications = 0;

            saveUser();

            updateUI();

        }
    );


/* =====================================================
   LOGOUT
===================================================== */

document
    .getElementById("logoutBtn")
    .addEventListener(
        "click",
        () => {

            const confirmed =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (!confirmed) return;


            app.classList.add("hidden");

            authScreen.classList.remove(
                "hidden"
            );


            loginForm.reset();

            showToast(
                "Logged out successfully."
            );

        }
    );


/* =====================================================
   MODAL
===================================================== */

function openModal(content) {

    modalContent.innerHTML =
        content;

    modalOverlay.classList.remove(
        "hidden"
    );

}


function closeModalWindow() {

    modalOverlay.classList.add(
        "hidden"
    );

    modalContent.innerHTML = "";

}


closeModal.addEventListener(
    "click",
    closeModalWindow
);


modalOverlay.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            modalOverlay
        ) {

            closeModalWindow();

        }

    }
);


/* =====================================================
   TOAST
===================================================== */

let toastTimer;


function showToast(message) {

    clearTimeout(toastTimer);


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 2800);

}


/* =====================================================
   HTML ESCAPE
===================================================== */

function escapeHTML(value) {

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

} 