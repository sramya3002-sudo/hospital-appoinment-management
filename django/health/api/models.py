from django.db import models
from django.contrib.auth.hashers import make_password

class User(models.Model):

    email = models.EmailField(max_length=191, unique=True)
    password = models.CharField(max_length=191)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):

        if self.password and not self.password.startswith('pbkdf2_sha256'):
            self.password = make_password(self.password)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.email


from django.db import models

class Appointment(models.Model):

    bookingId = models.CharField(max_length=50)
    patient = models.CharField(max_length=100)

    doctorName = models.CharField(max_length=100)

    date = models.CharField(max_length=20)
    time = models.CharField(max_length=20)

    status = models.CharField(max_length=20, default="Pending")

    amount = models.IntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.bookingId