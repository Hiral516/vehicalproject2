
import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .models import Vehicle, ServiceAppointment


# ==============================
# VEHICLE LIST AND REGISTRATION
# ==============================

@csrf_exempt
@require_http_methods(["GET", "POST"])
def vehicle_list(request):

    if request.method == "GET":
        vehicles = Vehicle.objects.all().values()

        return JsonResponse({
            "success": True,
            "vehicles": list(vehicles)
        })

    try:
        data = json.loads(request.body)

        vehicle = Vehicle.objects.create(
            vehicle_type=data.get("vehicle_type"),
            vehicle_number=data.get("vehicle_number"),
            vehicle_name=data.get("vehicle_name")
        )

        return JsonResponse({
            "success": True,
            "message": "Vehicle registered successfully",
            "id": vehicle.id
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse({
            "success": False,
            "message": "Invalid JSON data"
        }, status=400)

    except Exception as e:
        return JsonResponse({
            "success": False,
            "message": str(e)
        }, status=500)


# ==============================
# VEHICLE DELETE
# ==============================

@csrf_exempt
@require_http_methods(["DELETE"])
def vehicle_delete(request, id):

    try:
        vehicle = Vehicle.objects.get(id=id)
        vehicle.delete()

        return JsonResponse({
            "success": True,
            "message": "Vehicle deleted successfully"
        })

    except Vehicle.DoesNotExist:
        return JsonResponse({
            "success": False,
            "message": "Vehicle not found"
        }, status=404)

    except Exception as e:
        return JsonResponse({
            "success": False,
            "message": str(e)
        }, status=500)


# ==============================
# SERVICE APPOINTMENT BOOKING
# ==============================

@csrf_exempt
@require_http_methods(["POST"])
def create_appointment(request):

    try:
        data = json.loads(request.body)

        customer_name = data.get("customer_name")
        vehicle_number = data.get("vehicle_number")
        service = data.get("service")
        appointment_date = data.get("appointment_date")
        appointment_time = data.get("appointment_time")

        if not all([
            customer_name,
            vehicle_number,
            service,
            appointment_date,
            appointment_time
        ]):
            return JsonResponse({
                "success": False,
                "message": "All fields are required"
            }, status=400)

        appointment = ServiceAppointment.objects.create(
            customer_name=customer_name,
            vehicle_number=vehicle_number,
            service=service,
            appointment_date=appointment_date,
            appointment_time=appointment_time
        )

        return JsonResponse({
            "success": True,
            "message": "Appointment booked successfully!",
            "id": appointment.id
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse({
            "success": False,
            "message": "Invalid JSON data"
        }, status=400)

    except Exception as e:
        return JsonResponse({
            "success": False,
            "message": str(e)
        }, status=500)

@csrf_exempt
@require_http_methods(["PUT"])
def vehicle_update(request, id):
    try:
        data = json.loads(request.body)

        vehicle = Vehicle.objects.get(id=id)

        vehicle.vehicle_number = data.get(
            "vehicle_number",
            vehicle.vehicle_number
        )

        vehicle.vehicle_name = data.get(
            "vehicle_name",
            vehicle.vehicle_name
        )

        vehicle.vehicle_type = data.get(
            "vehicle_type",
            vehicle.vehicle_type
        )

        vehicle.save()

        return JsonResponse({
            "success": True,
            "message": "Vehicle updated successfully!"
        })

    except Vehicle.DoesNotExist:
        return JsonResponse({
            "success": False,
            "message": "Vehicle not found"
        }, status=404)

    except Exception as e:
        return JsonResponse({
            "success": False,
            "message": str(e)
        }, status=500)
