// importing frameworks using common js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const port = process.env.PORT || 3000;

// an example of importing using es module syntax is seen below
// import express from "express";

const app = express();

// setting middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors("*"));

// Importing model
const TodoModel = require("./model/Todo");

const connectionString = process.env.MONGODB_URI; //we added name of the database at the end of the string

async function startUp() {
  mongoose
    .connect(connectionString)
    .then(() => {
      console.log("Connected to the database");
      app.listen(port, () => {
        console.log(`server running at port ${port}`);
      });
    })
    .catch((err) => console.log(err));
}

startUp();

// // --------------------------------------------------------------------------------CRUD OPERATIONS

// --------------------------------------------------------------------------------API GET REQUEST
app.get("/todos", async (req, res) => {
  try {
    const response = await TodoModel.find({});

    console.log(response);

    res.json(response);
  } catch (error) {
    console.log(error);
    res.status(500).send("Error incurred with retrieving the task");
  }
});

// --------------------------------------------------------------------------------API POST REQUEST
app.post("/todos", async (req, res) => {
  try {
    console.log(req.body);

    const todo = req.body;

    //add the new item to the database
    const newItem = await TodoModel.create(todo);

    // res.send("Your post method is working");
    res.status(200).json({ messsage: "Successfully created a new task" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error incurred with creating the task" });
  }
});

// --------------------------------------------------------------------------------API DELETE REQUEST
app.delete("/todos/:id", async (req, res) => {
  try {
    let id = req.params.id;

    console.log(id);
    const deletedItem = await TodoModel.deleteOne({
      _id: id,
    });

    res.status(200).json({ message: "Delete successful" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error incurred with deleting the task" });
  }
});

// --------------------------------------------------------------------------------API PUT REQUEST
app.put("/todos/:id", async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);

    const { text } = req.body;

    const updateOptions = { text: text };
    const updateItem = await TodoModel.findByIdAndUpdate(id, updateOptions);

    res.status(200).json({ message: "Updated task" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error incurred wiith updating the task" });
  }
});
