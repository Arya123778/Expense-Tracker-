const Expense = require("../models/expense")

const addExpense = async (req, res) => {
    try {
        const expense = new Expense({
            title: req.body.title,
            amount: req.body.amount,
            category: req.body.category,
            userId: req.body.userId
        })

        await expense.save()

        res.status(201).json({
            message: "Expense added successfully"
        })
    } catch (error) {
        res.status(500).json({
            message: "Failed to add expense"
        })
    }
}

module.exports = { addExpense }
