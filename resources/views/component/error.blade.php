@if (session('error'))
    <script>
        window.onload = function () {
            Swal.fire({
                icon: 'error',
                title: 'Failed!',
                text: "{{ session('error') }}",
                showConfirmButton: false,
                timer: 2000,
                background: '#2a2a3c',
                color: '#f8d7da',
                iconColor: '#ff4c4c',
                toast: true,
                position: 'top-end',
                customClass: {
                    popup: 'shadow-lg rounded'
                }
            });
        };
    </script>
@endif
