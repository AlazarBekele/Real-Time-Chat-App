from django.db import models
from django.contrib.auth.models import AbstractUser
from django.db import models
# Create your models here.
class Room (models.Model):
    firstname = models.CharField(max_length=20)
    
class User(AbstractUser):
    firebase_uid = models.CharField(
        max_length=128,
        unique=True,
        null=True,
        blank=True
    )