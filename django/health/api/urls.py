from django.urls import path
from .views import login
from . import views

urlpatterns = [

    path('login/', login),
    path('appointments/', views.get_appointments),
    path('appointments/create/', views.create_appointment),
    path('appointments/update/', views.update_appointment),
    path('appointments/<int:id>/', views.delete_appointment),

]