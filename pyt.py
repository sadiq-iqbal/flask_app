import os
import io
from flask import Flask, redirect, url_for, render_template, request, jsonify, send_file
app = Flask(__name__)
authenticated = False


@app.route('/')
def hello_world():
    return render_template('index.html')


@app.route('/home')
def home():
    users = [
        {'first_name': 'Michael', 'last_name': 'Choi'},
        {'first_name': 'John', 'last_name': 'Supsupin'},
        {'first_name': 'Mark', 'last_name': 'Guillen'},
        {'first_name': 'KB', 'last_name': 'Tonel'}
    ]
    if authenticated:
        return render_template('index.html', items=users)
    else:
        return redirect(url_for('login'))


@app.route('/login', methods=['POST', 'GET'])
def login():
    if request.method == 'POST':
        if request.form.get('username', 'empty') == 'admin' and request.form['password'] == 'admin':
            global authenticated
            authenticated = True
            return redirect(url_for('home'))
        else:
            return render_template('login.html', error=True)
    else:
        return render_template('login.html')


@app.route('/api/users/<int:id>')
def users(id):
    return f"<h1>Hello user {id}</h1>", 200


@app.route('/api/imgs/<int:id>')
def imgs(id):
    img_path = os.path.join(app.root_path, f'static/img/{id}.jpg')
    if os.path.isfile(img_path):
        with open(img_path, 'rb') as f:
            img = f.read()
        return send_file(io.BytesIO(img), mimetype='image/jpeg')
    else:
        return '', 404


if __name__ == '__main__':
    app.run(debug=True)
