from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

class TodoIn(BaseModel):
    todoTitle: str
    todoDescription: str

app = FastAPI()

origins= ['http://127.0.0.1:5500']

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=['GET','POST','PUT','DELETE'],
    allow_headers=['*']
)

todo_items = []

# Get all todo items
@app.get("/todos")
def get_todos():
    return {"todos": todo_items}


# Get a specific todo item by its ID
@app.get("/todos/{item_id}")
def get_todo(item_id: int):
    if 0 <= item_id < len(todo_items):
        return {"todo": todo_items[item_id]}
    return {"error": "Item not found"}, 404

# Create a new todo item
@app.post("/todos")
def create_todo(item: TodoIn):
    if not item.todoTitle or not item.todoDescription:
        return {"error": "Both title and description are required"}, 400
    
    todo_items.append(item)
    return {"message": "Item added successfully", "item_id": len(todo_items) - 1}


# Update an existing todo item by its ID
@app.put("/todos/{item_id}")
def update_todo(item_id: int, item: str):
    if 0 <= item_id < len(todo_items):
        todo_items[item_id] = item
        return {"message": "Item updated successfully", "todo": todo_items[item_id]}
    return {"error": "Item not found"}, 404


# Delete a todo item by its ID
@app.delete("/todos/{item_id}")
def delete_todo(item_id: int):
    if 0 <= item_id < len(todo_items):
        deleted_item = todo_items.pop(item_id)
        return {"message": "Item deleted successfully"}
    return {"error": "Item not found"}, 404

