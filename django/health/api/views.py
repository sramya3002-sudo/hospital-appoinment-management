from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.hashers import check_password

from .models import User, Appointment
from .serializers import AppointmentSerializer


# ✅ LOGIN API
@api_view(['POST'])
def login(request):

    email = request.data.get('email')
    password = request.data.get('password')

    try:
        user = User.objects.get(email=email)

        if check_password(password, user.password):

            return Response({
                "status": "success",
                "message": "Login successful",
                "email": user.email
            })

        else:
            return Response({
                "status": "error",
                "message": "Invalid password"
            }, status=401)

    except User.DoesNotExist:
        return Response({
            "status": "error",
            "message": "User not found"
        }, status=401)


# ✅ CREATE APPOINTMENT API
@api_view(['POST'])
def create_appointment(request):

    serializer = AppointmentSerializer(data=request.data)
     
    if serializer.is_valid():
        serializer.save()

        return Response({
            "status": "success",
            "message": "Appointment saved"
        })

    return Response(serializer.errors, status=400)


# ✅ GET ALL APPOINTMENTS API
@api_view(['GET'])
def get_appointments(request):

    appointments = Appointment.objects.all().order_by('-id')

    serializer = AppointmentSerializer(
        appointments,
        many=True
    )

    return Response(serializer.data)


# ✅ UPDATE APPOINTMENT API
@api_view(['PUT'])
def update_appointment(request):

    bookingId = request.data.get('bookingId')

    try:
        appointment = Appointment.objects.get(
            bookingId=bookingId
        )

        serializer = AppointmentSerializer(
            appointment,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()

            return Response({
                "status": "success",
                "message": "Appointment updated"
            })

        return Response(serializer.errors, status=400)

    except Appointment.DoesNotExist:

        return Response({
            "status": "error",
            "message": "Appointment not found"
        }, status=404)
@api_view(['POST'])
def create_appointment(request):

    # 🔹 ADD print (before serializer)
    print("Incoming appointment data:", request.data)

    serializer = AppointmentSerializer(data=request.data)
     
    if serializer.is_valid():
        serializer.save()

        # 🔹 ADD print success
        print("Appointment saved successfully")

        return Response({
            "status": "success",
            "message": "Appointment saved"
        })

    # 🔹 ADD print error
    print("Serializer errors:", serializer.errors)

    return Response(serializer.errors, status=400) 
# ✅ DELETE APPOINTMENT API
@api_view(['DELETE'])
def delete_appointment(request, id):

    try:
        appointment = Appointment.objects.get(id=id)
        appointment.delete()

        return Response({
            "status": "success",
            "message": "Appointment deleted"
        })

    except Appointment.DoesNotExist:
        return Response({
            "status": "error",
            "message": "Appointment not found"
        }, status=404)