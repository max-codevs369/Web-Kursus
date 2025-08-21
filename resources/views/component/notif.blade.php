@if (session('success'))
    <script>
        window.onload = function () {
            Swal.fire({
                icon: 'success',
                title: 'Succesfully!',
                text: "{{ session('success') }}",
                showConfirmButton: false,
                timer: 2000,
                background: '#1e1e2f',
                color: '#f1f1f1',
                iconColor: '#00ffcc',
                toast: true,
                position: 'top-end',
                customClass: {
                    popup: 'shadow-lg rounded'
                }
            });
        };
    </script>
@endif
