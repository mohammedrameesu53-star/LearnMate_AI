from django.urls import path
from .views import *
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView


urlpatterns = [
    path('register/',RegisterView.as_view(),name="register"),
    path('token/',TokenObtainPairView.as_view(),name='token_obtain_pair'),
    path('token/refresh/',TokenRefreshView.as_view(),name='token_refresh'),
    
    path('send-otp/',SendOTPView.as_view()),
    path('verify-otp/',VerifyOTPView.as_view()),
]