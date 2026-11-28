
// A-DBMS MongoDB Capstone Project
// Student Information Management System

// 1. Select Database
use("CollegeDB");

// 2. Create Collection
db.createCollection("Students");

// 3. Insert Student Records
db.Students.insertMany([
  { rollNo: 101, name: "Aarav Sharma", age: 21, course: "MCA", semester: 1, city: "Jaipur", marks: 85 },
  { rollNo: 102, name: "Priya Verma", age: 22, course: "MCA", semester: 1, city: "Delhi", marks: 92 },
  { rollNo: 103, name: "Rahul Mehta", age: 23, course: "MCA", semester: 2, city: "Mumbai", marks: 76 },
  { rollNo: 104, name: "Sneha Gupta", age: 21, course: "BCA", semester: 5, city: "Pune", marks: 88 },
  { rollNo: 105, name: "Karan Singh", age: 22, course: "MCA", semester: 1, city: "Chandigarh", marks: 75 },
  { rollNo: 106, name: "Ananya Joshi", age: 20, course: "BCA", semester: 4, city: "Delhi", marks: 95 },
  { rollNo: 107, name: "Rohit Kumar", age: 24, course: "MCA", semester: 3, city: "Lucknow", marks: 73 },
  { rollNo: 108, name: "Neha Agarwal", age: 21, course: "BCA", semester: 5, city: "Mumbai", marks: 81 },
  { rollNo: 109, name: "Aditya Patel", age: 23, course: "MCA", semester: 2, city: "Ahmedabad", marks: 89 },
  { rollNo: 110, name: "Pooja Mishra", age: 22, course: "BCA", semester: 6, city: "Pune", marks: 78 }
]);

// 4. Display All Student Records
db.Students.find();

// 5. Search Student by Name and Roll Number
db.Students.find({ name: "Priya Verma" });
db.Students.find({ rollNo: 105 });

// 6. Update Student Details
db.Students.updateOne(
  { rollNo: 105 },
  { $set: { city: "Chandigarh", marks: 75 } }
);

// 7. Delete a Student Record
db.Students.deleteOne({ rollNo: 110 });

// 8. Sorting and Filtering
db.Students.find().sort({ marks: -1 });
db.Students.find().sort({ marks: 1 });
db.Students.find({ marks: { $gte: 80 } });

// 9. Aggregation - Calculate Average Marks
db.Students.aggregate([
  {
    $group: {
      _id: null,
      averageMarks: { $avg: "$marks" }
    }
  }
]);

// 10. Final Verification
db.getName();
db.Students.countDocuments();
db.Students.find().sort({ rollNo: 1 });

// A-DBMS MongoDB Capstone Project
// Student Information Management System

// 1. Select Database
use("CollegeDB");

// 2. Create Collection
db.createCollection("Students");

// 3. Insert Student Records
db.Students.insertMany([
  { rollNo: 101, name: "Aarav Sharma", age: 21, course: "MCA", semester: 1, city: "Jaipur", marks: 85 },
  { rollNo: 102, name: "Priya Verma", age: 22, course: "MCA", semester: 1, city: "Delhi", marks: 92 },
  { rollNo: 103, name: "Rahul Mehta", age: 23, course: "MCA", semester: 2, city: "Mumbai", marks: 76 },
  { rollNo: 104, name: "Sneha Gupta", age: 21, course: "BCA", semester: 5, city: "Pune", marks: 88 },
  { rollNo: 105, name: "Karan Singh", age: 22, course: "MCA", semester: 1, city: "Chandigarh", marks: 75 },
  { rollNo: 106, name: "Ananya Joshi", age: 20, course: "BCA", semester: 4, city: "Delhi", marks: 95 },
  { rollNo: 107, name: "Rohit Kumar", age: 24, course: "MCA", semester: 3, city: "Lucknow", marks: 73 },
  { rollNo: 108, name: "Neha Agarwal", age: 21, course: "BCA", semester: 5, city: "Mumbai", marks: 81 },
  { rollNo: 109, name: "Aditya Patel", age: 23, course: "MCA", semester: 2, city: "Ahmedabad", marks: 89 },
  { rollNo: 110, name: "Pooja Mishra", age: 22, course: "BCA", semester: 6, city: "Pune", marks: 78 }
]);

// 4. Display All Student Records
db.Students.find();

// 5. Search Student by Name and Roll Number
db.Students.find({ name: "Priya Verma" });
db.Students.find({ rollNo: 105 });

// 6. Update Student Details
db.Students.updateOne(
  { rollNo: 105 },
  { $set: { city: "Chandigarh", marks: 75 } }
);

// 7. Delete a Student Record
db.Students.deleteOne({ rollNo: 110 });

// 8. Sorting and Filtering
db.Students.find().sort({ marks: -1 });
db.Students.find().sort({ marks: 1 });
db.Students.find({ marks: { $gte: 80 } });

// 9. Aggregation - Calculate Average Marks
db.Students.aggregate([
  {
    $group: {
      _id: null,
      averageMarks: { $avg: "$marks" }
    }
  }
]);

// 10. Final Verification
db.getName();
db.Students.countDocuments();
db.Students.find().sort({ rollNo: 1 });
