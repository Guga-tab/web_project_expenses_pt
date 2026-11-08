let budgetValue = 0
let totalExpensesValue = 0

let balanceColor = "green"

let expenseEntries = [
    ["groceries", 33],
    ["restaurants", 50],
    ["transport", 12],
    ["home", 70],
    ["subscriptions", 14],
    ["groceries", 28],
    ["subscriptions", 12]
]

let categories = ["groceries", "restaurants", "transport", "home", "subscriptions"]
let categoriesTotals = []

for (const element of expenseEntries) {
    totalExpensesValue += element[1]
}

function calculateAverageExpense() {
    if(expenseEntries.length == 0){
        return 0
    }
    return totalExpensesValue / expenseEntries.length
}

function calculateBalance(){
    return budgetValue - totalExpensesValue
}

function updateBalanceColor() {
    if (calculateBalance() < 0) {
        balanceColor = "red"
    }else if(calculateBalance() < budgetValue * 0.25 && calculateBalance() > 0){
        balanceColor = "orange"
    }else{
        balanceColor = "green"
    }
}

function calculateCategoryExpenses(category) {
    let sum = 0
    for (const element of expenseEntries) {
        if(category == element[0]) sum += element[1]     
    }
    return sum
}

function calculateLargestCategory() {
    let maior = 0
    for (const category of categories) {
        if(maior < calculateCategoryExpenses(category))
            maior = calculateCategoryExpenses(category)
        categoriesTotals.push([category, calculateCategoryExpenses(category)])
    }
    for (const category of categoriesTotals) {
        if(category[1] == maior) return category[0]
    }
}

function addExpenseEntry(expense) {
    expenseEntries.push(expense)
    totalExpensesValue += expense[1]
}