from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello():
    return 'Hello, Lofties!'


@app.route('/ideas')
def ideas():
    return 'Here are some ideas for Lofties!'