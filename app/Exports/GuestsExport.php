<?php

namespace App\Exports;

use App\Models\Guest;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class GuestsExport implements FromCollection, WithHeadings, WithMapping, ShouldAutoSize, WithStyles
{
    protected $weddingId;

    public function __construct($weddingId)
    {
        $this->weddingId = $weddingId;
    }

    public function collection()
    {
        return Guest::where('wedding_id', $this->weddingId)->orderBy('name')->get();
    }

    public function map($guest): array
    {
        return [
            $guest->name,
            ucfirst($guest->group),
            ucfirst($guest->rsvp_status),
            $guest->plus_ones ?: 0,
            $guest->phone,
            $guest->email,
            $guest->notes,
        ];
    }

    public function headings(): array
    {
        return [
            'Name',
            'Group',
            'RSVP Status',
            'Plus Ones',
            'Phone',
            'Email',
            'Notes',
        ];
    }

    public function styles(Worksheet $sheet)
    {
        return [
            1 => ['font' => ['bold' => true]],
        ];
    }
}
