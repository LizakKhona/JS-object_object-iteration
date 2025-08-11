const user = {
    hobby: "gaming",
    premium: true
}
user.mood = "happy";
user.hobby = "skidiving";
user.premium = false;
const keys = Object.keys(user)
console.log(keys);

for (const key of keys) {
    const value = user[key]
    console.log(`${key}: ${value}`);
}



const countProps = function (obj) {
    let counting = 0;
    const objectKeys = Object.keys(obj);
    for (const objectKey of objectKeys) {
        counting += 1
    }
    return counting
};
console.log("Кількість властивостей:", countProps(user));



const employees = {
    jake: 10,
    helen: 12,
    joe: 9,
    sean: 10,
    ava: 11,
    jane: 11
}
const findBestEmployee = function (employees) {
    const values = Object.values(employees);
    let biggestResult = Math.max(...values);
    return biggestResult
}
console.log(findBestEmployee(employees));



const salaries = {
    jake: 1000,
    helen: 1200,
    joe: 900,
    sean: 1000,
    ava: 1100,
    jane: 1100
};
const countTotalSalary = function (employees) {
    let sum = 0;
    const arrSalaries = Object.values(employees);
    for (const salary of arrSalaries) {
        sum += salary
    }
    return sum
};
console.log("Сума зарплат:", countTotalSalary(salaries));



const fruits = [
    {
        name: "apple",
        quantity: 15,
        price: 10
    },
    {
        name: "grape",
        quantity: 20,
        price: 18
    },
    {
        name: "watermelon",
        quantity: 3,
        price: 15
    },
    {
        name: "mango",
        quantity: 5,
        price: 20
    }
]

const getAllPropValues = (arr, prop) => {
    const arrValues = [];
    for (const element of arr) {
        arrValues.push(element[prop])
    }
    return arrValues
}
console.log(getAllPropValues(fruits, "name"))



const products = [
    {
        name: "milk",
        quantity: 2,
        price: 20
    },
    {
        name: "apple",
        quantity: 5,
        price: 3
    },
    {
        name: "pizza",
        quantity: 1,
        price: 25
    },
    {
        name: "juice",
        quantity: 2,
        price: 5
    }
]

const calculateTotalPrice = (allProdcuts, productName) => {
    for (const product of allProdcuts) {
        if (product.name === productName) {
            const price = product.quantity * product.price
            return price
        }
    }
};
console.log(calculateTotalPrice(products, "juice"));
console.log(calculateTotalPrice(products, "milk"));



const account = {
    name: "Jack",
    surname: "Miller",
    "card number": 454965456,
    pin: 193563,
    balance: 10000,

    replenishment(amount) {
        this.balance += amount
        alert(`На вашому рахунку: ${this.balance}`); 
    },

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount
            alert(`На вашому рахунку залишилось: ${this.balance}`); 
        } else {
            alert("У вас недостатньо грошей!")
        }
    }
}

const balanceStory = [];


function isOperation() {
  return confirm("Чи хочете провести операцію?");
} 

function changeBalance() {
        const result = confirm("Натиснить 'OK' якщо хочете поповнити рахунок або 'Отмена' якщо хочете зняти гроші");

        if (result === true) {
        const replenishmentSum = parseFloat(prompt("Введіть суму поповнення:"));
        balanceStory.push(`+${replenishmentSum}`);
        account.replenishment(replenishmentSum)
        watchHistory()
        } else {
        const withdrawSum = parseFloat(prompt("Введіть суму зняття грошей:"));
        balanceStory.push(`-${withdrawSum}`);
        account.withdraw(withdrawSum)
        watchHistory()
        }
}


function watchHistory() {
  const question = confirm("Чи хочете подивитись історію рахунку?");

  if (question === true) {
    alert(`Ваша історія рахунку: ${balanceStory.join(", ")}`);
  } else {
    alert("Ваша операція закінчена! Бажаємо гарного дня!");
  }
} 


while (isOperation()) {
    changeBalance()
}
alert("Зрозуміло! Бажаємо гарного дня!")