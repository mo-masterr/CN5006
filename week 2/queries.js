// Task 1 - Master's education
db.people.aggregate([
    {
        $match: {
            education: "Master"
        }
    },
    {
        $group: {
            _id: "$maritalStatus",
            AvgAge: { $avg: "$age" },
            MinAge: { $min: "$age" },
            MaxAge: { $max: "$age" },
            AvgSalary: { $avg: "$salary" },
            MinSalary: { $min: "$salary" },
            MaxSalary: { $max: "$salary" }
        }
    }
])
// Task 2 - Female salary by age
db.people.aggregate([
    {
        $match: {
            gender: "Female"
        }
    },
    {
        $group: {
            _id: "$age",
            MinSalary: { $min: "$salary" },
            MaxSalary: { $max: "$salary" },
            AvgSalary: { $avg: "$salary" }
        }
    },
    {
        $sort: { _id: 1 }
    }
])
// Task 3 - Male salary by age
db.people.aggregate([
    {
        $match: {
            gender: "Male"
        }
    },
    {
        $group: {
            _id: "$age",
            MinSalary: { $min: "$salary" },
            MaxSalary: { $max: "$salary" },
            AvgSalary: { $avg: "$salary" }
        }
    },
    {
        $sort: { _id: 1 }
    }
])
// Task 4 - Marital status count
db.people.aggregate([
    {
        $match: {
            maritalStatus: {
                $in: ["Married", "Single"]
            }
        }
    },
    {
        $group: {
            _id: {
                gender: "$gender",
                maritalStatus: "$maritalStatus"
            },
            Count: { $sum: 1 }
        }
    }
])