
from django.db import models


class Vehicle(models.Model):
    VEHICLE_TYPE = [
        ('Car', 'Car'),
        ('Bike', 'Bike'),
        ('Scooter', 'Scooter'),
    ]

    vehicle_type = models.CharField(max_length=20, choices=VEHICLE_TYPE)
    vehicle_number = models.CharField(max_length=20)
    vehicle_name = models.CharField(max_length=100)

    def __str__(self):
        return self.vehicle_number


class ServiceAppointment(models.Model):
    customer_name = models.CharField(max_length=100)
    vehicle_number = models.CharField(max_length=20)
    service = models.CharField(max_length=100)
    appointment_date = models.DateField()
    appointment_time = models.TimeField()

    def __str__(self):
        return self.customer_name
