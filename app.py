from flask import Flask, render_template
import os

app = Flask(__name__, static_folder='static', template_folder='templates')


@app.route('/')
def index():
	"""Sirve la página de login (frontend).

	El formulario hace POST al endpoint remoto por defecto:
	https://flaskapiexample-production.up.railway.app/users/login
	"""
	return render_template('index.html')


if __name__ == '__main__':
	port = int(os.environ.get('PORT', 5000))
	app.run(host='0.0.0.0', port=port, debug=True)
