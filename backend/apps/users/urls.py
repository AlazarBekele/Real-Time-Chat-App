from django.urls import path
from .views import (
    profile,
    payment,
    users
)

urlpatterns = [
    path ('profile/', profile),
    path ('payment/', payment),
    path ('users/', users)
]
