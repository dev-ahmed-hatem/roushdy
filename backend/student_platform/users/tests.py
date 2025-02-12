from django.test import TestCase

import requests

requests.patch("http://127.0.0.1:8000/api/users/users/2/", data={"name": "ahmed updated"})
