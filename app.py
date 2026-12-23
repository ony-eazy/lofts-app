import sqlite3
from flask import Flask, render_template, request


app = Flask(__name__)
def init_db():
    conn = sqlite3.connect('ideas.db')
    conn.execute('''CREATE TABLE IF NOT EXISTS ideas (
                 id INTEGER PRIMARY KEY AUTOINCREMENT, 
                 text TEXT NOT NULL,
                 created_at TEXT DEFAULT CURRENT_TIMESTAMP
                 )
        ''')
    conn.commit()
    conn.close()

init_db()

@app.route('/')
def hello():
    return 'Hello, Lofties!'


@app.route('/ideas', methods=['GET', 'POST'])
def ideas():
    if request.method == 'POST':
        idea = request.form['idea'].strip()
        conn = sqlite3.connect('ideas.db')
        conn.execute('INSERT INTO ideas (text) VALUES (?)', (idea,))
        conn.commit()
        conn.close()
        return 'Thanks! Your idea was sent.'
    return render_template('ideas.html')

if __name__ == '__main__':
    app.run(debug=True, port=5001)