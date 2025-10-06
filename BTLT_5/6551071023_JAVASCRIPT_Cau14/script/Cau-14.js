function Student(name, numberId, gender){
  this.name = name;
  this.numberId = numberId;
  this.gender = gender;
  this.showInfo = function(){
    document.querySelector('.info-js')
      .innerHTML = `Name: ${this.name} <br> Age: ${this.numberId} <br> Gender: ${this.gender}`;
  }

}

let user1 = new Student("Du Nguyen An", 6551071001, "Male");
user1.showInfo();