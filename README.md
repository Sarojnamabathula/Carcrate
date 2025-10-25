# CarCrate Django Backend

## Setup (Windows)
python -m venv venv
venv\Scripts\activate

pip install -r requirements.txt

# Create DB & run
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser  # optional
python manage.py runserver 8000
