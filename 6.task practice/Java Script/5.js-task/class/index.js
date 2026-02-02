let users1 = {
  name: 'prasanna',
  age: 20,
  login(){
    console.log("hi",this.name);
    console.log("you are succesfully login 1");
  },
  logout(){
    console.log("loged out successfully 1");

  }
}

let users2 = {
  name: 'prabas',
  age: 29,
  login(){
    console.log("hi",this.name);
    console.log("you are succesfully login 2");
  },
  logout(){
    console.log("loged out successfully 2");

  }
}


// users1.login();
// users2.logout();


//---------------------------------without using class everytime do these for all user so we create a class it act as overall design or template ----------------------------//


//base class --parent class---superclass//
class Users{

  static noofusers = 0;
  constructor(name,age){
    //instance variable
    this.name = name;
    this.age = age;
    Users.noofusers++;
    

  }
   login(){
    console.log("hi",this.name);
    console.log("you are succesfully login");
  }
  logout(){
    console.log("hi",this.name);

    console.log("loged out successfully");

  }
  //static method invoke using class name 
  static displayuser(){
    console.log(Users.noofusers);
  }
}

let users3 = new Users('sai',22);
let users4 = new Users('saisus',25);

// users3.login();
// Users.displayuser();

//---inheritance-----------//

//child class , sub-class ,derived class


class PaidUser extends Users{
  constructor(name,age){
    super(name,age);
    this.storage = 100;
  }

  display(){
    console.log("he is paid user");
    return this;
  }
  //logout ------------overwrite--------------------------alreay have logout() it overwrite----- baseclass function change derived class----//
  logout(){
    console.log("logout from here");
  }

}

let user5 = new PaidUser('raj',50);
// user5.display();

//derived class access base class//
//base class not access derived class//





//method chaining ----------- only if we return this used only it work----//
user5.display().logout();








//get set two method to access variable inside class//
