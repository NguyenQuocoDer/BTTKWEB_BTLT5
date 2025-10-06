function User(name, age){
  this.name = name;
  this.age = age;
  this.showInfo = function(){
    document.querySelector('.info')
      .innerHTML = `Name: ${this.name} <br> SurName: ${this.Surname || ''} <br> Age: ${this.age}`;
  }

}

let user1 = new User("Max", 20);


user1.Surname = "Lee"
user1.age = 30;

user1.showInfo();