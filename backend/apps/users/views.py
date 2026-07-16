from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response

# Create your views here.
@api_view(["GET"])
def profile(request):
    print("Authorization:", request.headers.get("Authorization"))
    print("META:", request.META.get("HTTP_AUTHORIZATION"))

    return Response({
        "authorization": request.headers.get("Authorization"),
        "meta": request.META.get("HTTP_AUTHORIZATION"),
    })

@api_view(["POST"])
def payment(request):

    return Response({
        "message" : "This is chapa api endpoints"
    })