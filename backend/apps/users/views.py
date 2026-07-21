from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from firebase_admin import auth

# import the model comtain User
from apps.users.models import User

# serializer
from apps.users.serializers import UserSerializer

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
    email_verified = decoded_token.get("email_verified")

    user = User.objects.filter(firebase_uid=uid).first()

    if user:
        print("User already exists")
    else:
        user = User.objects.create(
            firebase_uid=uid,
            email=email,
            username=email
        )
        print("User Is Save In Django DB")
    
    return Response({
        "uid": uid,
        "email": email,
        "email_verified": email_verified
    })

@api_view(["GET"])
def users(request):
    users = User.objects.all()
    serializers = UserSerializer(users, many=True)

    return Response(serializers.data)

@api_view(["POST"])
def payment(request):
    return Response({
        "message" : "This is chapa api endpoints"
    })