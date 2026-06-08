from django.urls import path
from .views import *
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView


urlpatterns = [
    path('register/',RegisterView.as_view(),name="register"),
    
    #  Email Varification (Brevo)-registration
    path('send-otp/',SendOTPView.as_view()),
    path('verify-otp/',VerifyOTPView.as_view()),
    
    #  MFA (Multi-factor authentication)
    path('login-otp/',LoginView.as_view(),name='login-otp'), 
    path('verify-login-otp/',VerifyLoginOTPView.as_view(),name='verify-login-otp'),
    
    # Reset Password
    path("forgot-password/",ForgotPasswordView.as_view()),
    path("reset-password/",ResetPasswordView.as_view()),
    
    
    # RBAC (Role based access control)
    path("admin/",AdminDashboardView.as_view()),
    path("mentor/",MentorDashboardView.as_view()),
    path("student/",StudentDashboardView.as_view()),


    path('token/',TokenObtainPairView.as_view(),name='token_obtain_pair'),
    path('token/refresh/',TokenRefreshView.as_view(),name='token_refresh'),
    
]