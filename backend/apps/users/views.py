from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from firebase_admin import auth

# Create your views here.
@api_view(["GET"])
def profile(request):
    print("Authorization:", request.headers.get("Authorization"))
    print("META:", request.META.get("HTTP_AUTHORIZATION"))

    authorization = request.headers.get("Authorization")

    if not authorization:
        return Response(
            {"error" : "Authorization header missing"},
            status=401
        )
    id_token = authorization.split(" ")[1]

    decoded_token = auth.verify_id_token(id_token)
    uid = decoded_token["uid"]
    email = decoded_token["email"]
    
    return Response({
        "uid": uid,
        "email": email,
        "email_verified": decoded_token.get("email_verified")
    })

@api_view(["POST"])
def payment(request):
    return Response({
        "message" : "This is chapa api endpoints"
    })