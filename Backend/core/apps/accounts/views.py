from rest_framework.views import APIView
from .serializers import *
from rest_framework.response import Response
from rest_framework import status 
from .utils import generate_otp
from .models import User, OTP
from django.core.mail import send_mail
from django.conf import settings



class RegisterView(APIView):
    def post(self,request):
        serializer = RegisterSerializer(data = request.data)
        
        if serializer.is_valid():
            serializer.save()
            return Response({
                "massage":"User Registered Successfully",
                "data":serializer.data
            },status=status.HTTP_201_CREATED)
        
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)  
            


class SendOTPView(APIView):

    def post(self, request):

        serializer = SendOTPSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        email = serializer.validated_data['email']

        user = User.objects.filter(
            email=email
        ).first()

        if not user:
            return Response(
                {"message": "User not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        otp_code = generate_otp()

        OTP.objects.create(
            user=user,
            code=otp_code
        )

        send_mail(
            subject='LearnMate Verification',
            message=f'Your OTP is {otp_code}',
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[email],
            fail_silently=False,
        )

        return Response(
            {
                'message': 'OTP sent successfully'
            },
            status=status.HTTP_200_OK
        )            
            
          
class VerifyOTPView(APIView):

    def post(self, request):

        serializer = VerifyOTPSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        email = serializer.validated_data['email']

        otp = serializer.validated_data['otp']

        user = User.objects.filter(
            email=email
        ).first()

        if not user:
            return Response(
                {"message": "User not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        otp_obj = OTP.objects.filter(
            user=user,
            code=otp,
            is_used=False
        ).last()

        if not otp_obj:

            return Response(
                {
                    "message": "Invalid OTP"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        otp_obj.is_used = True

        otp_obj.save()

        user.is_verified = True

        user.save()

        return Response(
            {
                "message": "Email verified successfully"
            }
        )            