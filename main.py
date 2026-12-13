from email import header, message
import email
from email.policy import default
from unicodedata import category
from unittest import result

from fastapi import Body, FastAPI, HTTPException
from pydantic import BaseModel, EmailStr

app = FastAPI()
@app.get("/")
def root():
    return {"message": "Hello World"}
# this path parameters example API
@app.get("/user/{user_id}")
def userid(user_id: int):
    return {
        "message": "User ID received successfully",
        "user_id": user_id
    }



#this is a query parameters example API  / query parameters use in filtering the data, shorting  like amazon
@app.get("/users")
def users(user_id:int,user_name: str):
    return {
        "message": "User details received successfully",
        "user_id": user_id,
        "user_name": user_name
    }

@app.get("/products")
def products(name:str=None, price:float=10.0):
    return {
        "message": "Product details received successfully",
        "name": name,
        "price": price
    }
#this is pydantic model example API
class User(BaseModel):
    name: str
    email: EmailStr
    age: int

@app.post("/users")
def create_user(user: User):
    return {
        "message": "User created successfully",
        "user": user.name,
        "email": user.email,
        "age": user.age
    }    

#nested pydantic model example API
class Address(BaseModel):
    street: str
    city: str
    state: str
    zip_code: str


class User(BaseModel):
    name: str
    email: EmailStr
    age: int
    address: Address

@app.post("/usersdetails")
def nested_userdata(user:User):
    return{
        "message":"nested class combined",
        "name": user.name,
        "address": user.address.street,
        "state":user.address.state,
        "email":user.email,
        "age":user.age

    }    

# list of pydantic model example API
TodoList = []
class Todo(BaseModel):
    title: str
    description: str
    completed: bool

@app.post("/todos")
def create_todo(todo: Todo):
    TodoList.append(todo)
    return {
        "message": "Todo created successfully",
        "todo": todo
    }    
@app.get("/todos")
def get_todos():
    return {
        "message": "Todos retrieved successfully",
        "todos": TodoList
    }
@app.get("/todos/{todo_id}")
def get_todo(todo_id: int):
    if todo_id < 0 or todo_id >= len(TodoList):
        return {"message": "Todo not found"}
    return {
        "message": "Todo retrieved successfully",
        "todo": TodoList[todo_id]
    }
@app.put("/todos/{todo_id}")
def update_todo(todo_id: int, todo: Todo):  
    if todo_id < 0 or todo_id >= len(TodoList):
        return {"message": "Todo not found"}
    TodoList[todo_id] = todo
    return {
        "message": "Todo updated successfully",
        "todo": todo
    }   


 #hide some response by response body example API
class UserResponse(BaseModel):
        name: str
        email: EmailStr
        password: str
class UserResponseModel(BaseModel):
        name: str
        email: EmailStr

@app.post("/userdetailsh", response_model=UserResponseModel)
def user_details(user: UserResponse):
          return {
                "name": user.name,
                "email": user.email,
                "password": user.password
          }          

#Exception handling example API
@app.get("/divide")
def divide_numbers(a: float, b: float):
     result = a / b
   
     if result!= 1:
        
        raise HTTPException(
          
          status_code=400, 
          detail="Division by zero is not allowed.")
        return {"result": result}

        
 
  