<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Guest extends Model
{
    protected $fillable = [
        'wedding_id',
        'name',
        'phone',
        'email',
        'group',
        'rsvp_status',
        'plus_ones',
        'notes',
    ];

    protected $casts = [
        'plus_ones' => 'integer',
    ];

    public function wedding()
    {
        return $this->belongsTo(Wedding::class);
    }
}
