from fastapi import FastAPI

app = FastAPI()

@app.get("/api")
def test():
    return {"greetings": "Hello React"}


@app.post("/api/auth/login")
def login():
    print("hello world")
