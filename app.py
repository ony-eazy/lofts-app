from flask import Flask, render_template, request


app = Flask(__name__)

@app.route('/')
def hello():
    return 'Hello, Lofties!'


@app.route('/ideas', methods=['GET', 'POST'])
def ideas():
    if request.method == 'POST':
        idea = request.form['idea'].strip()
        print('New idea:', idea)
        return 'Thanks! Your idea was sent.'
    return render_template('ideas.html')

if __name__ == '__main__':
    app.run(debug=True, port=5001)