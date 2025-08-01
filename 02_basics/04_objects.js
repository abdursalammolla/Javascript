// const tinderUser = new Object(); // This is a singleton object //
const tinderUser = {}; // Non singleton object //

tinderUser.id = "123abc";
tinderUser.name = "salam";
tinderUser.age = "23";
tinderUser.isLoggedIn = false;

// console.log(tinderUser);

const regularUser = {
  email: "salam@gmail.com",
  fullname: {
    userfullname: {
      firstname: "abdur",
      lastname: "salam",
    },
  },
};

// console.log(regularUser.fullname.userfullname.firstname);

const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "a", 4: "b" };
const obj3 = { 5: "a", 6: "b" };

const obj4 = Object.assign({}, obj1, obj2, obj3);
// console.log(obj4);

// console.log(obj4 === obj1); //true

// const allobj = { ...obj1, ...obj2, ...obj3 };
// console.log(allobj);

const users = [
  {
    id: 1,
    name: "salam",
  },
  {
    id: 2,
    name: "sakib",
  },
  {
    id: 3,
    name: "sahid",
  },
];
// console.log(users[1].name);

// console.log(tinderUser);

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty("name"));

//**************** OBJ distructoring ****************/
const course = {
  coursename: "js in hindi",
  price: "999",
  courseInstructor: "salam",
};

// console.log(course.courseInstructor);

// obj distructoring //
const { courseInstructor: instructor } = course;

// console.log(courseInstructor);

console.log(instructor); // change longName to shortname//
