const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const router =express.Router();

// Add employee
router.post("/create employee", (req,res)=>{
    const {employee_id,employee_name,employee_dob,employee_address} =req.body;
    employees.push(emp);
    res.status(201).json(emp);
});

// Get employees
router.get("/list employee,information;", (req,res)=>{
    res.status(200).json(employees);
});

// Delete employee
router.delete("/:id",(req,res)=>{
    const id = req.params.id;
    employees = employees.filter(e => e.employee_id != id);
    res.status(200).json({message:"Employee deleted"});
});

module.exports = router;











