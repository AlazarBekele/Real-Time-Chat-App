from django.shortcuts import render
from ..users.models import Room
# Create your views here.
def room_list(request):
    rooms = Room.objects.all()