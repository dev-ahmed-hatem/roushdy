from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response


class CustomPagination(PageNumberPagination):
    page_size_query_param = 'page_size'
    page_size = 10

    def paginate_queryset(self, queryset, request, view=None):
        no_pagination = request.query_params.get('no_pagination')
        if no_pagination:
            print("here")
            return None
        return super().paginate_queryset(queryset, request, view)

    def get_paginated_response(self, data):
        if self.page is None:
            return Response({"total_pages": 1,
                             'current_page': 1,
                             'page_size': self.page_size,
                             'count': len(data),
                             'next': self.get_next_link(),
                             'previous': self.get_previous_link(),
                             'results': data, })

        # Return paginated response with total pages
        return Response({
            "total_pages": self.page.paginator.num_pages,
            'current_page': self.page.number,
            'count': self.page.paginator.count,
            'next': self.get_next_link(),
            'previous': self.get_previous_link(),
            'results': data,
        })
