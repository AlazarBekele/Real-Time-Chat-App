from django.urls import path
from .views import profile, payment

urlpatterns = [
    path ('profile/', profile),
    path ('payment/', payment)
]
