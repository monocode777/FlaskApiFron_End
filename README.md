# FlaskApiFron_End

Pequeña interfaz de login que envía credenciales por POST a:

https://flaskapiexample-production.up.railway.app/users/login

Si la respuesta contiene { token }, se muestra el token. Si hay error, se muestra un meme.

Cómo usar

- Instalar dependencias (recomendado):

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

- Ejecutar con Flask:

```bash
python app.py
```

Abrir http://localhost:5000 en tu navegador.

Alternativa sin instalar: abre `templates/index.html` directamente en tu navegador, pero la política CORS del endpoint remoto puede impedir el POST directo en algunos navegadores.

Notas

- El HTML está en `templates/index.html`.
- CSS: `static/css/style.css`.
- JS: `static/js/app.js`.
# FlaskApiFron_End