let expenses = [];
let edit = -1;

function addExpense(){

    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;

    if(name == "" || amount == ""){
        alert("Enter all fields");
        return;
    }

    let data = {
        name: name,
        amount: Number(amount),
        category: category
    };

    if(edit == -1){
        expenses.push(data);
    }else{
        expenses[edit] = data;
        edit = -1;
    }

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";

    showExpenses();
}

function showExpenses(){

    let list = document.getElementById("expenseList");
    list.innerHTML = "";

    let total = 0;

    for(let i = 0; i < expenses.length; i++){

        total += expenses[i].amount;

        list.innerHTML += `
        <tr>
            <td>${expenses[i].name}</td>
            <td>${expenses[i].amount}</td>
            <td>${expenses[i].category}</td>
            <td>
                <button onclick="editExpense(${i})">Edit</button>
                <button onclick="deleteExpense(${i})">Delete</button>
            </td>
        </tr>
        `;
    }

    document.getElementById("total").innerText = total;
}

function deleteExpense(i){
    expenses.splice(i,1);
    showExpenses();
}

function editExpense(i){

    document.getElementById("name").value = expenses[i].name;
    document.getElementById("amount").value = expenses[i].amount;
    document.getElementById("category").value = expenses[i].category;

    edit = i;
}