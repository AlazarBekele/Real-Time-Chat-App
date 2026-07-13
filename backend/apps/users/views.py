from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response

# Create your views here.
@api_view(["GET"])
def profile(request):
    authorization = request.headers.get("Authorization")
    if not authorization:
        return Response({
            "error": "Authorization header missing"
        }, status=401)
    id_token = authorization.split(" ")[1]
    return Response ({
        "token": id_token
    })