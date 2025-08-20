from rest_framework import generics
from .models import Transaction   # avec le point (.) car models.py est dans la même app
from .serializers import TransactionSerializer  

class TransactionListCreateView(generics.ListCreateAPIView):
    queryset = Transaction.objects.all()
    serializer_class = TransactionSerializer
class TransactionRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Transaction.objects.all()
    serializer_class = TransactionSerializer
    lookup_field = 'id'  # Utiliser 'id' comme champ de recherche