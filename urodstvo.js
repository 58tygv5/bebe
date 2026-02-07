// Массив пользователей
const users = [
    { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
    { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
    { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
    { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
]

// Функция для получения активных пользователей
function getActiveUsers(userArray){
    return userArray.filter(function(user){
        return user.isActive == true 
    })
}

// Функция для получения имен пользователей 
const getUserNames = userArray => userArray.map(user => user.name);

//поиск пользователей
function findUserById(user, id){

    const choUser = user.find(user => user.id == id);
    return choUser ?? null;
}

//подсчет статистики 
function getUsersStatistics(userArray){
    const total = userArray.length;
    const activeUsers = getActiveUsers(userArray);
    const evenactive= activeUsers.length;
    const inactive = total - evenactive;
    return{total, even: evenactive, in: inactive};
        
}

//средний возраст 
function getAverageAge(usersArray) {
    const agesArray = users.map(user => user.age);
    let sum = agesArray.reduce(function (total, age) {
        return total + age;
    }, 0);
    return sum / agesArray.length;
}
//ключ - город; значение - массив пользователя
function groupUsersByCity(users) {
    const result = {};
    users.forEach(user => {
        const city = user.city;
        if (!result[city]) {
            result[city] = [];
        }
        result[city].push(user);
    });
    return result;
}



// Вывод результата в консоль
console.log(getActiveUsers(users))
console.log(getUserNames(users))
console.log(findUserById(users, 3))
console.log(getUsersStatistics(users))
console.log(getAverageAge(users))
console.log(groupUsersByCity(users))