<!DOCTYPE html>
<html>
<head>
    <title>Guest List</title>
    <style>
        body { font-family: sans-serif; font-size: 12px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { bg-color: #f2f2f2; }
        .header { text-align: center; margin-bottom: 20px; }
        .summary { margin-bottom: 20px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Guest List</h1>
        <p>{{ $wedding->name }} - {{ $wedding->date }}</p>
    </div>

    <div class="summary">
        <p><strong>Total Guests:</strong> {{ $guests->count() }} (Plus ones: {{ $guests->sum('plus_ones') }})</p>
        <p><strong>Confirmed:</strong> {{ $guests->where('rsvp_status', 'confirmed')->count() }}</p>
    </div>

    <table>
        <thead>
            <tr>
                <th>Name</th>
                <th>Group</th>
                <th>RSVP</th>
                <th>+1</th>
                <th>Contact</th>
                <th>Notes</th>
            </tr>
        </thead>
        <tbody>
            @foreach($guests as $guest)
            <tr>
                <td>{{ $guest->name }}</td>
                <td>{{ ucfirst($guest->group) }}</td>
                <td>
                    <span style="color: {{ $guest->rsvp_status === 'confirmed' ? 'green' : ($guest->rsvp_status === 'declined' ? 'red' : 'orange') }}">
                        {{ ucfirst($guest->rsvp_status) }}
                    </span>
                </td>
                <td>{{ $guest->plus_ones > 0 ? '+' . $guest->plus_ones : '-' }}</td>
                <td>
                    {{ $guest->phone }}<br>
                    {{ $guest->email }}
                </td>
                <td>{{ $guest->notes }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
