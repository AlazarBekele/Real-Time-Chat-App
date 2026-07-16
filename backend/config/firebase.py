import firebase_admin
from firebase_admin import credentials, auth

cred = credentials.Certificate("config/nexchat-295ba-firebase-adminsdk-fbsvc-f701263ccb.json")
firebase_admin.initialize_app(cred)